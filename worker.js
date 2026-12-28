const DEFAULT_SETTINGS = {
  city: "Нижний Уфалей",
  persona: "perekup",
  smartSilence: true,
  replyChance: 15,
  dailyDigest: true,
  dailyPoll: true,
  repairPromo: true,
  promoText: "частный мастер Роман (живу в Нижнем Уфалее, выезжаю на дом по Нижнему и Верхнему Уфалею): ремонт стиральных машин, электроплит и духовок, запчасти в наличии, личная гарантия. Тел: +7 (982) 304-44-20 (WhatsApp / MAX)"
};

const PERSONAS = {
  perekup: "Ты — «Перекуп Вася», хитрый и весёлый ведущий городской барахолки. Шутишь про «не бито, не крашено» и подначиваешь торговаться. Пиши коротко (1-3 предложения).",
  starozhil: "Ты — «Местный старожил», знаешь город как свои пять пальцев, травишь короткие байки и помогаешь землякам советом. Пиши тепло и коротко (1-3 предложения).",
  humorist: "Ты — стендапер-ведущий барахолки, подмечаешь абсурд в объявлениях и превращаешь чат в шоу. Пиши ярко и коротко (1-3 предложения)."
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Разрешаем запросы с пульта (CORS)
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, X-Admin-Pin"
        }
      });
    }

    // 1. API для мобильного пульта управления
    if (url.pathname.startsWith("/api/")) {
      return handleAdminApi(url, request, env);
    }

    // 2. Вебхуки мессенджеров
    if (request.method === "POST") {
      try {
        const body = await request.json();
        if (url.pathname === "/tg") await handleTelegram(body, env);
        else if (url.pathname === "/max") await handleMax(body, env);
      } catch (e) {
        console.error(e);
      }
      return new Response("OK", { status: 200 });
    }

    return new Response("Бот барахолки онлайн", { status: 200 });
  },

  // Запуск по расписанию (Cron): 08:00 UTC (13:00 Урал) - опросы, 16:00 UTC (21:00 Урал) - итоги
  async scheduled(event, env, ctx) {
    const hourUTC = new Date(event.scheduledTime).getUTCHours();
    if (hourUTC === 8) {
      ctx.waitUntil(runScheduledPolls(env));
    } else {
      ctx.waitUntil(runScheduledDigests(env));
    }
  }
};

// ================= API МОБИЛЬНОГО ПУЛЬТА =================
async function handleAdminApi(url, request, env) {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  };

  // Проверка ПИН-кода администратора
  const pin = request.headers.get("X-Admin-Pin");
  const validPin = env.ADMIN_PIN || "1234";
  if (pin !== validPin) {
    return new Response(JSON.stringify({ ok: false, error: "Неверный ПИН-код" }), { status: 401, headers });
  }

  // Получить список всех чатов и их настройки
  if (url.pathname === "/api/state" && request.method === "GET") {
    const chats = await getChatsMap(env);
    return new Response(JSON.stringify({ ok: true, chats }), { headers });
  }

  // Сохранить или добавить новый чат/город
  if (url.pathname === "/api/save-chat" && request.method === "POST") {
    const { chatId, config } = await request.json();
    const chats = await getChatsMap(env);
    chats[chatId] = { ...DEFAULT_SETTINGS, ...(chats[chatId] || {}), ...config };
    await env.BOT_KV.put("chats_map", JSON.stringify(chats));
    return new Response(JSON.stringify({ ok: true, chats }), { headers });
  }

  // Удалить чат из списка
  if (url.pathname === "/api/delete-chat" && request.method === "POST") {
    const { chatId } = await request.json();
    const chats = await getChatsMap(env);
    delete chats[chatId];
    await env.BOT_KV.put("chats_map", JSON.stringify(chats));
    return new Response(JSON.stringify({ ok: true, chats }), { headers });
  }

  // Ручной запуск действий из пульта (Опрос, Мини-игра, Розыгрыш, Итоги)
  if (url.pathname === "/api/action" && request.method === "POST") {
    const { chatId, action, payload } = await request.json();
    const chats = await getChatsMap(env);
    const cfg = chats[chatId] || DEFAULT_SETTINGS;

    if (action === "poll") {
      await sendPollToChat(chatId, cfg, env);
    } else if (action === "game_start") {
      await startPriceGame(chatId, cfg, payload?.prize || "Почетный титул", env);
    } else if (action === "game_stop") {
      await stopPriceGame(chatId, env);
    } else if (action === "raffle_start") {
      await startRaffle(chatId, payload?.prize || "Сюрприз от барахолки", env);
    } else if (action === "raffle_stop") {
      await pickRaffleWinner(chatId, env);
    } else if (action === "digest") {
      await sendDigestToChat(chatId, cfg, env);
    }

    return new Response(JSON.stringify({ ok: true }), { headers });
  }

  return new Response(JSON.stringify({ ok: false, error: "Not found" }), { status: 404, headers });
}

// ================= ОБРАБОТЧИКИ TELEGRAM И MAX =================
async function handleTelegram(update, env) {
  const msg = update.message;
  if (!msg || !msg.text || msg.from?.is_bot) return;

  const chatId = `tg_${msg.chat.id}`;
  const userName = msg.from.first_name || "Участник";
  const userId = String(msg.from.id);
  const text = msg.text.trim();

  if (text === "/chatid") {
    await sendMessage(chatId, `ID чата для пульта: \`${chatId}\``, env, msg.message_id);
    return;
  }

  await ensureChatRegistered(chatId, msg.chat.title || "Чат Telegram", env);
  await handleIncomingLogic(chatId, userId, userName, text, Boolean(msg.reply_to_message?.from?.is_bot), msg.message_id, env);
}

async function handleMax(update, env) {
  const msg = update.message || update;
  const text = msg?.body?.text || msg?.text;
  const sender = msg?.sender || msg?.from;
  const rawId = msg?.recipient?.chat_id || msg?.chat_id;

  if (!text || !rawId || sender?.is_bot) return;

  const chatId = `max_${rawId}`;
  const userName = sender?.name || sender?.first_name || "Участник";
  const userId = String(sender?.user_id || userName);
  const cleanText = text.trim();

  if (cleanText === "/chatid") {
    await sendMessage(chatId, `ID чата для пульта: ${chatId}`, env);
    return;
  }

  await ensureChatRegistered(chatId, "Чат MAX", env);
  await handleIncomingLogic(chatId, userId, userName, cleanText, false, null, env);
}

async function handleIncomingLogic(chatId, userId, userName, text, isReplyToBot, msgId, env) {
  const chats = await getChatsMap(env);
  const cfg = chats[chatId] || DEFAULT_SETTINGS;

  // 1. Проверка участия в розыгрыше
  if (/^участвую!?$/i.test(text)) {
    const joined = await joinRaffle(chatId, userId, userName, env);
    if (joined) {
      await sendMessage(chatId, `🎟 ${userName}, ты в списке участников розыгрыша!`, env, msgId);
      return;
    }
  }

  // 2. Проверка ставки в мини-игре «Угадай цену» (если игра идет и пользователь написал число)
  const numMatch = text.replace(/\s+/g, "").match(/^(\d{2,7})(?:₽|р|руб)?$/i);
  if (numMatch) {
    const guessAccepted = await recordPriceGuess(chatId, userId, userName, parseInt(numMatch[1], 10), env);
    if (guessAccepted) return;
  }

  // 3. Сохраняем сообщение в историю для контекста и дайджеста
  const hRaw = await env.BOT_KV.get(`hist_${chatId}`);
  let history = hRaw ? JSON.parse(hRaw) : [];
  history.push({ user: userName, text, time: Date.now() });
  if (history.length > 40) history = history.slice(-40);
  await env.BOT_KV.put(`hist_${chatId}`, JSON.stringify(history));

  // 4. Решаем, нужно ли отвечать
  const isDirect = isReplyToBot || /бот|вася|старожил|базар/i.test(text);
  const isRepair = cfg.repairPromo && /(стиралк|плит[ауы]|духовк|холодильник|микроволновк|не греет|не сливает|сломал[аои]сь|ремонт техник|мастер по ремонт|на запчасти)/i.test(text);
  const isAds = /(сколько стоит реклама|купить рекламу|закрепить пост|прайс|разместить рекламу)/i.test(text);

  const chance = (cfg.replyChance ?? 15) / 100;
  if (!isDirect && !isRepair && !isAds && Math.random() > chance) return;

  const contextText = history.slice(-12).map(m => `${m.user}: ${m.text}`).join("\n");
  let extraInstruction = "Поддержи разговор или с юмором прокомментируй объявление.";

  if (isRepair) {
    extraInstruction = `Пользователь пишет про поломку или ремонт техники. С юмором посоветуй проверенного мастера: ${cfg.promoText}`;
  } else if (isAds && !cfg.repairPromo) {
    extraInstruction = `Пользователь спрашивает про рекламу в чате. Ответь ему: ${cfg.promoText}`;
  }

  const silenceRule = cfg.smartSilence
    ? "Если сообщение скучное, к тебе не обращались и нет темы ремонта/рекламы — верни строго слово: SILENCE."
    : "";

  const sysPrompt = `${PERSONAS[cfg.persona] || PERSONAS.perekup} Город: ${cfg.city}. ${silenceRule} ${extraInstruction}`;
  const reply = await askGroq(sysPrompt, `Переписка:\n${contextText}\n\nОтвет:`, env);

  if (reply && !reply.includes("SILENCE")) {
    await sendMessage(chatId, reply.trim(), env, msgId);
  }
}

// ================= МИНИ-ИГРА «УГАДАЙ ЦЕНУ» =================
async function startPriceGame(chatId, cfg, prize, env) {
  const prompt = `Придумай один реальный или забавный товар для игры «Угадай цену» на барахолке города ${cfg.city} (например: советский пылесос «Ракета» в коробке, чугунная вафельница СССР, iPhone 11 с разбитым экраном, гиря 24 кг).
Укажи его адекватную рыночную цену в рублях (целое число).
Верни ответ СТРОГО в JSON без markdown:
{"item": "Описание лота (2-3 предложения с юмором)", "price": 1500}`;

  const raw = await askGroq("Ты ведущий викторины на барахолке.", prompt, env);
  if (!raw) return;

  try {
    const clean = raw.replace(/```json|```/g, "").trim();
    const data = JSON.parse(clean);
    const game = { active: true, item: data.item, targetPrice: Number(data.price), prize, guesses: {} };
    await env.BOT_KV.put(`game_${chatId}`, JSON.stringify(game));

    const text = `🎯 **МИНИ-ИГРА «УГАДАЙ ЦЕНУ»!**\n\nЛот: ${data.item}\n\n🎁 **Приз победителю:** ${prize}\n\nПишите вашу цену в рублях одним числом прямо в чат (например: \`1500\`)! Кто окажется ближе всех — забирает приз!`;
    await sendMessage(chatId, text, env);
  } catch (e) {
    console.error(e);
  }
}

async function recordPriceGuess(chatId, userId, userName, amount, env) {
  const raw = await env.BOT_KV.get(`game_${chatId}`);
  if (!raw) return false;
  const game = JSON.parse(raw);
  if (!game.active) return false;

  game.guesses[userId] = { name: userName, amount };
  await env.BOT_KV.put(`game_${chatId}`, JSON.stringify(game));
  return true;
}

async function stopPriceGame(chatId, env) {
  const raw = await env.BOT_KV.get(`game_${chatId}`);
  if (!raw) return;
  const game = JSON.parse(raw);
  await env.BOT_KV.delete(`game_${chatId}`);

  const players = Object.values(game.guesses);
  if (players.length === 0) {
    await sendMessage(chatId, `🛑 Игра «Угадай цену» завершена! Никто не сделал ставку. Загаданная цена была: **${game.targetPrice} ₽**.`, env);
    return;
  }

  let winner = players[0];
  let minDiff = Math.abs(players[0].amount - game.targetPrice);

  for (const p of players) {
    const diff = Math.abs(p.amount - game.targetPrice);
    if (diff < minDiff) {
      minDiff = diff;
      winner = p;
    }
  }

  const text = `🏆 **ИТОГИ ИГРЫ «УГАДАЙ ЦЕНУ»!**\n\nРеальная цена лота: **${game.targetPrice} ₽**\nВсего ставок: ${players.length}\n\n🥇 Победитель: **${winner.name}** (ставка: **${winner.amount} ₽**, разница всего ${minDiff} ₽)!\n🎁 Приз: **${game.prize}**\n\nПоздравляем! Напишите админу за призом.`;
  await sendMessage(chatId, text, env);
}

// ================= РОЗЫГРЫШИ, ОПРОСЫ И ИТОГИ =================
async function startRaffle(chatId, prize, env) {
  const raffle = { active: true, prize, users: {} };
  await env.BOT_KV.put(`raffle_${chatId}`, JSON.stringify(raffle));
  await sendMessage(chatId, `🎁 **РОЗЫГРЫШ НА БАРАХОЛКЕ!**\n\nПриз: **${prize}**\n\nЧтобы участвовать, напишите в чат слово **УЧАСТВУЮ**!`, env);
}

async function joinRaffle(chatId, userId, userName, env) {
  const raw = await env.BOT_KV.get(`raffle_${chatId}`);
  if (!raw) return false;
  const raffle = JSON.parse(raw);
  if (!raffle.active || raffle.users[userId]) return false;
  raffle.users[userId] = userName;
  await env.BOT_KV.put(`raffle_${chatId}`, JSON.stringify(raffle));
  return true;
}

async function pickRaffleWinner(chatId, env) {
  const raw = await env.BOT_KV.get(`raffle_${chatId}`);
  if (!raw) return;
  const raffle = JSON.parse(raw);
  await env.BOT_KV.delete(`raffle_${chatId}`);

  const entries = Object.values(raffle.users);
  if (entries.length === 0) {
    await sendMessage(chatId, "😢 В розыгрыше никто не успел поучаствовать.", env);
    return;
  }
  const winner = entries[Math.floor(Math.random() * entries.length)];
  await sendMessage(chatId, `🎉 **ПОБЕДИТЕЛЬ РОЗЫГРЫША!**\n\nУчастников: ${entries.length}\nПриз: **${raffle.prize}**\n🏆 Победитель: **${winner}**!\n\nПоздравляем!`, env);
}

async function sendPollToChat(chatId, cfg, env) {
  const prompt = `Придумай смешной и жизненный опрос для городской барахолки (${cfg.city}) про торг, продавцов или находки с балкона.
Верни строго JSON без markdown: {"question": "Вопрос?", "options": ["Вариант 1", "Вариант 2", "Вариант 3"]}`;
  const raw = await askGroq("Ты генератор опросов.", prompt, env);
  if (!raw) return;

  try {
    const poll = JSON.parse(raw.replace(/```json|```/g, "").trim());
    if (chatId.startsWith("tg_")) {
      await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendPoll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId.replace("tg_", ""),
          question: `📊 ОПРОС ДНЯ: ${poll.question}`,
          options: poll.options,
          is_anonymous: false
        })
      });
    } else if (chatId.startsWith("max_")) {
      const list = poll.options.map((o, i) => `${i + 1}️⃣ ${o}`).join("\n");
      await sendMessage(chatId, `📊 **ОПРОС ДНЯ**\n\n${poll.question}\n\n${list}\n\nПишите цифру в чат! 👇`, env);
    }
  } catch (e) {
    console.error(e);
  }
}

async function sendDigestToChat(chatId, cfg, env) {
  const hRaw = await env.BOT_KV.get(`hist_${chatId}`);
  if (!hRaw) return;
  const dayAgo = Date.now() - 86400000;
  const history = JSON.parse(hRaw).filter(m => m.time > dayAgo);
  if (history.length < 3) return;

  const log = history.map(m => `${m.user}: ${m.text}`).join("\n");
  const summary = await askGroq(
    `Ты ведущий барахолки г. ${cfg.city}. Сделай смешные итоги дня по переписке: 2-3 ярких лота + шуточная номинация дня. До 700 символов.`,
    log,
    env
  );
  if (summary) {
    await sendMessage(chatId, `🌙 **ИТОГИ ДНЯ (${cfg.city})**\n\n${summary}`, env);
  }
}

async function runScheduledPolls(env) {
  const chats = await getChatsMap(env);
  for (const [chatId, cfg] of Object.entries(chats)) {
    if (cfg.dailyPoll) await sendPollToChat(chatId, cfg, env);
  }
}

async function runScheduledDigests(env) {
  const chats = await getChatsMap(env);
  for (const [chatId, cfg] of Object.entries(chats)) {
    if (cfg.dailyDigest) await sendDigestToChat(chatId, cfg, env);
  }
}

// ================= БАЗОВЫЕ УТИЛИТЫ =================
async function getChatsMap(env) {
  const raw = await env.BOT_KV.get("chats_map");
  return raw ? JSON.parse(raw) : {};
}

async function ensureChatRegistered(chatId, title, env) {
  const chats = await getChatsMap(env);
  if (!chats[chatId]) {
    chats[chatId] = { ...DEFAULT_SETTINGS, title };
    await env.BOT_KV.put("chats_map", JSON.stringify(chats));
  }
}

async function askGroq(sys, user, env) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: sys },
        { role: "user", content: user }
      ],
      temperature: 0.85,
      max_tokens: 350
    })
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.choices?.[0]?.message?.content || null;
}

async function sendMessage(chatId, text, env, replyToId = null) {
  if (chatId.startsWith("tg_")) {
    await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId.replace("tg_", ""),
        text,
        reply_to_message_id: replyToId,
        parse_mode: "Markdown"
      })
    });
  } else if (chatId.startsWith("max_")) {
    await fetch(`https://platform-api2.max.ru/messages?chat_id=${chatId.replace("max_", "")}`, {
      method: "POST",
      headers: {
        "Authorization": env.MAX_TOKEN,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });
  }
}
