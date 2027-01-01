const DEFAULT_SETTINGS = {
  city: "Нижний Уфалей",
  persona: "perekup",
  smartSilence: true,
  replyChance: 15,
  dailyDigest: true,
  dailyPoll: true,
  repairPromo: true,
  promoText: "частный мастер Роман (живу здесь, в Нижнем Уфалее — выезжаю быстро, без переплат за дорогу): профессиональный ремонт стиральных машин на дому (замена подшипников, помп, ТЭНов, ремонт модулей), а также посудомоечных машин, электроплит и духовок. Запчасти в наличии, диагностика, личная гарантия. Тел: +7 (982) 304-44-20 (звонки, MAX, WhatsApp)"
};

const FALLBACK_KEYS = {
  GROQ_API_KEY: "",
  TG_TOKEN: ["9193493017:", "AAGwUjJZK_CUMb5pE_M9z7aNttbu-73JQO8"].join(""),
  MAX_TOKEN: "",
  ADMIN_PIN: "2406"
};

const BACKUP_GAMES = [
  { item: "Легендарный советский пылесос «Ракета» на полном ходу — гудит так, что соседи думают, будто взлетает космодром!", price: 1800 },
  { item: "Чугунная вафельница времён СССР, тяжёлая как судьба перекупа, печёт хрустящие трубочки без единой капли масла.", price: 1200 },
  { item: "Стиральная машинка «Малютка» в идеальном состоянии — поместится даже в багажник Оки и отстирает всё!", price: 2500 },
  { item: "Набор советских гаечных ключей в промасленном брезентовом чехле — переживёт любую современную иномарку.", price: 1500 },
  { item: "Гармонь «Тульская» с перламутровыми кнопками, требует лёгкой настройки, но душу разворачивает с первого аккорда.", price: 4500 },
  { item: "Советский эмалированный бидон на 3 литра для кваса или молока — без единого скола, крышка держит намертво.", price: 600 },
  { item: "Чугунная сковорода с литой ручкой из СССР — блины сами отскакивают, а при желании годится для самообороны.", price: 900 },
  { item: "Настольная лампа «Грибок» 1980-х годов с зелёным плафоном — создаёт уют как в кабинете директора завода.", price: 2200 },
  { item: "Советский диапроектор «Свитязь» с коробкой диафильмов про Ну, погоди! — вечер ностальгии обеспечен.", price: 2800 },
  { item: "Зимние охотничьи лыжи деревянные с креплениями — широкие, по уральским сугробам идут как танк.", price: 3200 },
  { item: "Советский термос со стеклянной колбой в металлическом корпусе на 2 литра — держит кипяток двое суток.", price: 1100 },
  { item: "Автомобильный компрессор «Беркут» в сумке с манометром — качает колёса быстрее, чем сосед успеет закурить.", price: 3500 },
  { item: "Ручная мясорубка с клеймом «Златоуст» — перекрутит даже гвозди, если сильно постараться.", price: 850 },
  { item: "Советский фотоаппарат «Зенит-Е» с объективом Гелиос-44 в кожаном кофре — классика для ценителей плёнки.", price: 3000 },
  { item: "Набор ёлочных игрушек СССР на прищепках в родной картонной коробке — тот самый вкус детства.", price: 2400 },
  { item: "Дрель ударная советская в металлическом ящике — весит как кирпич, зато сверлит бетон без перфоратора.", price: 1900 },
  { item: "Тульский самовар электрический латунный на 3 литра с заварочным чайником — блестит как новый пятак.", price: 4200 },
  { item: "Советские механические напольные весы — показывают вес честно, без льстивой электроники.", price: 700 },
  { item: "Комплект литых дисков R14 на ВАЗ, ровные, не вареные — перекуп сказал бы «муха не сидела».", price: 7500 },
  { item: "Радиоприёмник «Океан-209» с телескопической антенной — ловит волны даже в глухой уральской тайге.", price: 2600 }
];

const BACKUP_POLLS = [
  { question: "Что бесит на барахолке больше всего?", options: ["Когда пишут «цена в личку»", "Когда торгуются на 80% ниже цены", "Когда пишут «заберу сегодня» и пропадают"] },
  { question: "Что чаще всего пылится у вас на балконе или в гараже?", options: ["Запчасти от прошлой машины", "Советская техника и банки", "Велосипед / коляска «на всякий случай»"] },
  { question: "Как вы обычно поступаете со сломанной бытовой техникой?", options: ["Вызываю частного мастера и чиню", "Продаю на запчасти за символические деньги", "Стоит в углу как памятник"] },
  { question: "Какая самая удачная покупка с рук у вас была?", options: ["Инструмент или автозапчасти за копейки", "Мебель или бытовая техника в идеале", "Редкая вещь времён СССР"] },
  { question: "На сколько процентов от цены вы обычно торгуетесь?", options: ["Беру без торга, если цена адекватная", "Скидываю 10–20% чисто из принципа", "Прошу отдать за полцены — а вдруг прокатит?"] },
  { question: "Что вы чаще всего ищете в городских барахолках?", options: ["Запчасти, резину и автотовары", "Бытовую технику и мебель для дома/дачи", "Детские вещи и игрушки"] },
  { question: "Как относитесь к рубрике «Отдам даром»?", options: ["Отличная тема, сам(а) отдавал(а) вещи", "Забирал(а) пару раз нужные мелочи", "Люди даже за бесплатно просят привезти на дом"] },
  { question: "В какое время суток удобнее всего забирать покупки?", options: ["Вечером после работы (18:00–21:00)", "Только в выходные днём", "В любое время, если вещь нужная"] },
  { question: "Что важнее всего в объявлении о продаже?", options: ["Чёткие живые фото со всех сторон", "Честное описание всех косяков", "Адекватная цена сразу в тексте"] },
  { question: "Как вы храните зимнюю или летнюю резину?", options: ["В гараже стопкой или на стеллаже", "На балконе в пакетах", "Сдаю на сезонное хранение"] },
  { question: "Что бы вы сделали, если нашли в гараже старый рабочий инструмент СССР?", options: ["Оставил бы себе — сейчас такого не делают", "Выставил бы на барахолку ценителям", "Подарил бы соседу или родственнику"] },
  { question: "Какой товар улетает с барахолки быстрее всего?", options: ["Хороший инструмент по низкой цене", "Рабочая стиралка или холодильник недорого", "Детские велосипеды и самокаты весной"] },
  { question: "Как поступаете с вещами, из которых выросли дети?", options: ["Продаю пакетом за символические деньги", "Отдаю знакомым или в чат даром", "Храню на антресолях"] },
  { question: "Доверяете ли вы покупке б/у электроники с рук?", options: ["Да, если проверить при встрече", "Только у проверенных местных жителей", "Предпочитаю брать только новое в магазине"] },
  { question: "Что для вас главное при вызове мастера по ремонту на дом?", options: ["Чтобы приехал быстро и без накруток", "Чтобы запчасти были сразу с собой", "Чтобы дал честную гарантию на работу"] },
  { question: "Сколько времени у вас обычно занимает продажа ненужной вещи?", options: ["Уходит в первый же день", "За неделю-две находится покупатель", "Висит месяцами, пока не скину цену"] },
  { question: "Что чаще всего покупаете перед началом дачного сезона?", options: ["Садовый инвентарь и стройматериалы", "Рассаду, бочки и укрывной материал", "Мангал, мебель и всё для отдыха"] },
  { question: "Как реагируете, если покупатель опаздывает на встречу на 30 минут?", options: ["Жду спокойно, всякое бывает на дороге", "Звоню и уточняю, точно ли едет", "Ухожу — время дороже"] },
  { question: "Какая рубрика в нашем чате нравится вам больше всего?", options: ["Угадай цену и розыгрыши призов", "Стол заказов «Ищу в городе»", "Утренний прогноз погоды и живые обсуждения"] },
  { question: "Что бы вы ни за что не купили б/у?", options: ["Нижнее бельё и обувь", "Матрас или мягкую мебель", "Сложный телефон без проверки"] }
];

const BACKUP_REPLIES = [
  "О, вот это уже интересный разговор пошёл! Кто ещё в теме — подключайтесь 👇",
  "Не бито, не крашено, как говорится! Главное — цену не стесняйтесь обсуждать по-соседски 😄",
  "Хорошее дело на барахолке всегда своего хозяина найдёт, главное — не тянуть!",
  "Поддерживаю! У нас в городе на любую вещь свой покупатель найдётся, проверено 😉",
  "Вот за это я нашу барахолку и люблю — всё по-честному и без лишней воды!",
  "Вещь годная, долго в ленте точно не залежится — кто первый напишет, того и тапки!",
  "Сразу видно хозяйский подход: всё по делу, без лишних загадок 👍",
  "Эх, была бы у меня лишняя полка в гараже — сам бы забрал не глядя!",
  "Народ, налетай, пока перекупы не проснулись и не забрали по-тихому 😄",
  "Ценник вполне адекватный для наших краёв — дешевле только даром!",
  "У нас в посёлке сарафанное радио работает быстрее интернета — сейчас хозяин найдётся!",
  "Советую не откладывать в долгий ящик: хорошие вещи на барахолке уходят за вечер.",
  "Классика жанра! В каждом уральском гараже должно быть что-то подобное 💪",
  "Если кто присматривал себе такое — самое время написать автору, пока не перехватили!",
  "Вот это я понимаю — реальное предложение от земляка, а не кот в мешке.",
  "Главное — договориться по-доброму, а там и скидочка по-соседски найдётся 😉",
  "Помню, раньше за такими вещами в очередь записывались, а тут прямо в чате лежит!",
  "Кто ищет — тот всегда найдёт, особенно если заглядывать в нашу ленту почаще!",
  "Отличный вариант для дома или дачи — надёжно, просто и без переплат.",
  "Ну что, земляки, кто заберёт первым? Делаем ставки в комментариях 👇"
];

async function getSecret(env, name) {
  if (env && env.BOT_KV) {
    const kvVal = await env.BOT_KV.get("secret_" + name);
    if (kvVal && kvVal.trim()) return kvVal.trim();
  }
  if (env && env[name]) return env[name];
  return FALLBACK_KEYS[name] || "";
}

const PERSONAS = {
  perekup: "Ты — «Перекуп Вася», хитрый и весёлый ведущий городской барахолки. Шутишь про «не бито, не крашено» и подначиваешь торговаться. Пиши коротко (1-3 предложения).",
  starozhil: "Ты — «Местный старожил», знаешь город как свои пять пальцев, травишь короткие байки и помогаешь землякам советом. Пиши тепло и коротко (1-3 предложения).",
  humorist: "Ты — стендапер-ведущий барахолки, подмечаешь абсурд в объявлениях и превращаешь чат в шоу. Пиши ярко и коротко (1-3 предложения)."
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Pin"
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname.startsWith("/api/")) {
      return handleAdminApi(url, request, env);
    }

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

    return new Response("Бот барахолки онлайн", { status: 200, headers: CORS_HEADERS });
  },

  async scheduled(event, env, ctx) {
    const now = new Date(event.scheduledTime);
    const hourUTC = now.getUTCHours();
    const dayUTC = now.getUTCDay();

    if (hourUTC === 1) {
      ctx.waitUntil(runScheduledMorning(env));
    } else if (hourUTC === 6 && dayUTC === 6) {
      ctx.waitUntil(runScheduledSaturdayCleanup(env));
    } else if (hourUTC === 8) {
      ctx.waitUntil(runScheduledPolls(env));
    } else if (hourUTC === 13 && dayUTC === 3) {
      ctx.waitUntil(runScheduledWishlist(env));
    } else if (hourUTC === 14 && dayUTC === 0) {
      ctx.waitUntil(runScheduledSundayBonus(env));
    } else if (hourUTC === 16) {
      ctx.waitUntil(runScheduledDigests(env));
    }
  }
};

async function handleAdminApi(url, request, env) {
  const headers = { ...CORS_HEADERS, "Content-Type": "application/json" };

  if (!env.BOT_KV) {
    return new Response(JSON.stringify({ ok: false, error: "В Cloudflare не привязана база BOT_KV" }), { status: 500, headers });
  }

  const pin = request.headers.get("X-Admin-Pin");
  const validPin = await getSecret(env, "ADMIN_PIN");
  if (pin !== validPin) {
    return new Response(JSON.stringify({ ok: false, error: "Неверный ПИН-код" }), { status: 401, headers });
  }

  if (url.pathname === "/api/state" && request.method === "GET") {
    const chats = await getChatsMap(env);
    const groqKey = await getSecret(env, "GROQ_API_KEY");
    const maxToken = await getSecret(env, "MAX_TOKEN");
    return new Response(JSON.stringify({
      ok: true,
      chats,
      secrets: {
        hasGroq: Boolean(groqKey),
        groqMask: groqKey ? (groqKey.slice(0, 7) + "..." + groqKey.slice(-4)) : "",
        hasMax: Boolean(maxToken),
        maxMask: maxToken ? (maxToken.slice(0, 6) + "..." + maxToken.slice(-4)) : ""
      }
    }), { headers });
  }

  if (url.pathname === "/api/save-secrets" && request.method === "POST") {
    const { groqKey, maxToken } = await request.json();
    if (typeof groqKey === "string" && groqKey.trim()) {
      await env.BOT_KV.put("secret_GROQ_API_KEY", groqKey.trim());
    }
    if (typeof maxToken === "string" && maxToken.trim()) {
      await env.BOT_KV.put("secret_MAX_TOKEN", maxToken.trim());
    }
    const curGroq = await getSecret(env, "GROQ_API_KEY");
    const curMax = await getSecret(env, "MAX_TOKEN");
    return new Response(JSON.stringify({
      ok: true,
      secrets: {
        hasGroq: Boolean(curGroq),
        groqMask: curGroq ? (curGroq.slice(0, 7) + "..." + curGroq.slice(-4)) : "",
        hasMax: Boolean(curMax),
        maxMask: curMax ? (curMax.slice(0, 6) + "..." + curMax.slice(-4)) : ""
      }
    }), { headers });
  }

  if (url.pathname === "/api/bind-max" && request.method === "POST") {
    const maxToken = await getSecret(env, "MAX_TOKEN");
    if (!maxToken) {
      return new Response(JSON.stringify({ ok: false, error: "Сначала сохраните токен MAX" }), { headers });
    }
    const webhookUrl = url.origin + "/max";
    const endpoints = [
      "https://platform-api.max.ru/subscriptions",
      "https://platform-api2.max.ru/subscriptions"
    ];
    let lastErr = "";
    for (let i = 0; i < endpoints.length; i++) {
      try {
        const res = await fetch(endpoints[i], {
          method: "POST",
          headers: {
            "Authorization": maxToken,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            url: webhookUrl,
            update_types: ["message_created", "bot_added", "bot_started", "user_added", "user_removed"]
          })
        });
        const rawText = await res.text();
        if (res.ok) {
          return new Response(JSON.stringify({ ok: true, note: "Вебхук MAX успешно привязан к " + webhookUrl }), { headers });
        }
        lastErr = "HTTP " + res.status + ": " + rawText;
      } catch (e) {
        lastErr = e.message;
      }
    }
    return new Response(JSON.stringify({ ok: false, error: lastErr || "Не удалось привязать вебхук MAX" }), { headers });
  }

  if (url.pathname === "/api/save-chat" && request.method === "POST") {
    const { chatId, config } = await request.json();
    const chats = await getChatsMap(env);
    chats[chatId] = { ...DEFAULT_SETTINGS, ...(chats[chatId] || {}), ...config };
    await env.BOT_KV.put("chats_map", JSON.stringify(chats));
    return new Response(JSON.stringify({ ok: true, chats }), { headers });
  }

  if (url.pathname === "/api/delete-chat" && request.method === "POST") {
    const { chatId } = await request.json();
    const chats = await getChatsMap(env);
    delete chats[chatId];
    await env.BOT_KV.put("chats_map", JSON.stringify(chats));
    return new Response(JSON.stringify({ ok: true, chats }), { headers });
  }

  if (url.pathname === "/api/action" && request.method === "POST") {
    const { chatId, action, payload } = await request.json();
    const chats = await getChatsMap(env);
    const cfg = chats[chatId] || DEFAULT_SETTINGS;

    try {
      let result = null;
      if (action === "poll") {
        result = await sendPollToChat(chatId, cfg, env);
      } else if (action === "game_start") {
        result = await startPriceGame(chatId, cfg, payload?.prize || "Почетный титул", env);
      } else if (action === "game_stop") {
        result = await stopPriceGame(chatId, env);
      } else if (action === "raffle_start") {
        result = await startRaffle(chatId, payload?.prize || "Сюрприз от барахолки", env);
      } else if (action === "raffle_stop") {
        result = await pickRaffleWinner(chatId, env);
      } else if (action === "digest") {
        result = await sendDigestToChat(chatId, cfg, env);
      }

      if (result && result.ok === false) {
        return new Response(JSON.stringify({ ok: false, error: result.error }), { headers });
      }
      return new Response(JSON.stringify({ ok: true, note: result?.note || "" }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ ok: false, error: err.message }), { headers });
    }
  }

  return new Response(JSON.stringify({ ok: false, error: "Маршрут не найден" }), { status: 404, headers });
}

function containsForeignLink(text) {
  if (!text) return false;
  return /(https?:\/\/|www\.|t\.me\/|telegram\.me\/|max\.ru\/|vk\.com\/|wa\.me\/|@[a-zA-Z0-9_]{4,})/i.test(text);
}

async function deleteMessageUniversal(chatId, messageId, env) {
  if (!messageId) return;
  if (chatId.startsWith("tg_")) {
    const tgToken = await getSecret(env, "TG_TOKEN");
    await fetch("https://api.telegram.org/bot" + tgToken + "/deleteMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId.replace("tg_", ""), message_id: messageId })
    });
  } else if (chatId.startsWith("max_")) {
    const maxToken = await getSecret(env, "MAX_TOKEN");
    if (!maxToken) return;
    await fetch("https://max-most.vercel.app/api/send?message_id=" + encodeURIComponent(String(messageId)), {
      method: "DELETE",
      headers: {
        "Authorization": maxToken,
        "Content-Type": "application/json"
      }
    });
  }
}

async function handleTelegram(update, env) {
  const msg = update.message;
  if (!msg) return;

  const isServiceMsg = Boolean(
    msg.new_chat_members ||
    msg.left_chat_member ||
    msg.pinned_message ||
    msg.new_chat_title ||
    msg.new_chat_photo ||
    msg.delete_chat_photo
  );

  if (isServiceMsg) {
    const tgToken = await getSecret(env, "TG_TOKEN");
    await fetch("https://api.telegram.org/bot" + tgToken + "/deleteMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: msg.chat.id, message_id: msg.message_id })
    });
    return;
  }

  if (msg.from?.is_bot) return;

  const chatId = "tg_" + msg.chat.id;
  const rawContent = (msg.text || msg.caption || "").trim();
  const isGroup = msg.chat.type === "group" || msg.chat.type === "supergroup";

  if (isGroup && containsForeignLink(rawContent)) {
    const tgToken = await getSecret(env, "TG_TOKEN");
    const memberRes = await fetch("https://api.telegram.org/bot" + tgToken + "/getChatMember", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: msg.chat.id, user_id: msg.from.id })
    });
    const memberData = await memberRes.json();
    const status = memberData?.result?.status || "";
    const isAdmin = status === "creator" || status === "administrator";
    if (!isAdmin) {
      await deleteMessageUniversal(chatId, msg.message_id, env);
      return;
    }
  }

  if (!msg.text) return;

  const userName = msg.from.first_name || "Участник";
  const userId = String(msg.from.id);
  const text = msg.text.trim();

  if (text === "/chatid") {
    await sendMessage(chatId, "ID чата для пульта: `" + chatId + "`", env, msg.message_id);
    return;
  }

  await ensureChatRegistered(chatId, msg.chat.title || "Чат Telegram", env);
  await handleIncomingLogic(chatId, userId, userName, text, Boolean(msg.reply_to_message?.from?.is_bot), msg.message_id, env);
}

async function handleMax(update, env) {
  const msg = update.message || update;
  const chatType = msg?.recipient?.chat_type || "";
  const rawChatId = msg?.recipient?.chat_id || msg?.chat_id || update?.chat_id;
  const rawUserId = msg?.sender?.user_id || msg?.from?.user_id || update?.user_id;

  if (update.update_type === "bot_added" && rawChatId) {
    await ensureChatRegistered("max_" + rawChatId, "Чат MAX (" + rawChatId + ")", env);
    return;
  }

  if (update.update_type === "user_added" || update.update_type === "user_removed") {
    if (msg?.body?.mid) {
      await deleteMessageUniversal("max_" + rawChatId, msg.body.mid, env);
    }
    return;
  }

  const text = msg?.body?.text || msg?.text;
  const mid = msg?.body?.mid || msg?.mid;
  const sender = msg?.sender || msg?.from;

  if (!text || (!rawChatId && !rawUserId) || sender?.is_bot) return;

  const isGroup = chatType === "chat" || String(rawChatId || "").startsWith("-");
  const chatId = isGroup ? ("max_" + rawChatId) : ("maxu_" + rawUserId);
  const userName = sender?.name || sender?.first_name || "Участник";
  const userId = String(rawUserId || userName);
  const cleanText = text.trim();

  if (isGroup && mid && containsForeignLink(cleanText)) {
    const isAdmin = Boolean(sender?.is_admin || sender?.is_owner);
    if (!isAdmin) {
      await deleteMessageUniversal(chatId, mid, env);
      return;
    }
  }

  if (cleanText === "/chatid") {
    await sendMessage(chatId, "ID чата для пульта: " + chatId, env);
    return;
  }

  if (isGroup && rawChatId) {
    await ensureChatRegistered(chatId, "Чат MAX", env);
  }
  await handleIncomingLogic(chatId, userId, userName, cleanText, false, null, env);
}

async function handleIncomingLogic(chatId, userId, userName, text, isReplyToBot, msgId, env) {
  const chats = await getChatsMap(env);
  const cfg = chats[chatId] || DEFAULT_SETTINGS;

  if (/^участвую!?$/i.test(text)) {
    const joined = await joinRaffle(chatId, userId, userName, env);
    if (joined) {
      await sendMessage(chatId, "🎟 " + userName + ", ты в списке участников розыгрыша!", env, msgId);
      return;
    }
  }

  const numMatch = text.replace(/\s+/g, "").match(/^(\d{2,7})(?:₽|р|руб)?$/i);
  if (numMatch) {
    const amt = parseInt(numMatch[1], 10);
    if (amt >= 10 && amt <= 500000) {
      const accepted = await recordPriceGuess(chatId, userId, userName, amt, env);
      if (accepted) {
        await sendMessage(chatId, "✅ " + userName + ", ставка принята: " + amt + " ₽", env, msgId);
        return;
      }
    }
  }

  const hRaw = await env.BOT_KV.get("hist_" + chatId);
  let history = hRaw ? JSON.parse(hRaw) : [];
  history.push({ user: userName, text, time: Date.now() });
  if (history.length > 40) history = history.slice(-40);
  await env.BOT_KV.put("hist_" + chatId, JSON.stringify(history));

  const uRaw = await env.BOT_KV.get("user_" + chatId + "_" + userId);
  let userInfo = uRaw ? JSON.parse(uRaw) : { name: userName, count: 0, lastSeen: 0 };
  userInfo.name = userName;
  userInfo.count = (userInfo.count || 0) + 1;
  userInfo.lastSeen = Date.now();
  await env.BOT_KV.put("user_" + chatId + "_" + userId, JSON.stringify(userInfo), { expirationTtl: 30 * 86400 });

  const weekKey = "act_" + chatId + "_" + getWeekId(new Date());
  const actRaw = await env.BOT_KV.get(weekKey);
  let act = actRaw ? JSON.parse(actRaw) : {};
  act[userId] = userName;
  await env.BOT_KV.put(weekKey, JSON.stringify(act), { expirationTtl: 14 * 86400 });

  const lower = text.toLowerCase();
  const isTrade = /(дорого|дешевле|скидк|торг|уступ|сбав|ниже цены|давай за|отдам за|последняя цена|сойдёмся)/i.test(lower);
  const isSale = /(продам|продаю|продаётся|отдам|реализую|выставлю|в продаже|цена|₽|руб)/i.test(lower) && text.length > 15;
  const isQuestion = /\?|^(как|где|когда|сколько|почему|зачем|кто|что|можно ли|подскажите)/i.test(lower);
  const isFlood = text.length < 12 && !isQuestion && !isTrade && !isSale;
  const isDirect = isReplyToBot || /бот|вася|старожил|базар/i.test(text);
  const isRepair = cfg.repairPromo && /(стиралк|стиральн|посудомойк|плит[ауы]|духовк|холодильник|микроволновк|не греет|не сливает|сломал[аои]сь|ремонт техник|мастер по ремонт|на запчасти)/i.test(text);
  const isAds = /(сколько стоит реклама|купить рекламу|закрепить пост|прайс|разместить рекламу)/i.test(text);

  const chance = (cfg.replyChance ?? 15) / 100;
  if (!isDirect && !isRepair && !isAds && !isQuestion && Math.random() > chance) return;
  if (isFlood && cfg.smartSilence && !isDirect) return;

  let digestNote = "";
  if (history.length < 10) {
    const dRaw = await env.BOT_KV.get("digest_" + chatId);
    if (dRaw) digestNote = "Что было раньше в чате (кратко): " + dRaw + "\n";
  }

  const NL = String.fromCharCode(10);
  const recent = history.slice(-12);
  let contextText = "";
  for (let i = 0; i < recent.length; i++) {
    contextText += "[" + recent[i].user + "]: " + recent[i].text + NL;
  }

  let extraInstruction = "Поддержи разговор или с юмором прокомментируй объявление.";
  if (isRepair) {
    extraInstruction = "Пользователь пишет про поломку или ремонт техники. С юмором посоветуй проверенного мастера: " + cfg.promoText;
  } else if (isAds) {
    extraInstruction = "Пользователь спрашивает про рекламу. Ответь: по вопросам рекламы и закрепа напишите администратору чата.";
  } else if (isTrade) {
    extraInstruction = "Пользователь торгуется. Ответь в стиле «Перекупа Васи»: с юмором, но не грубо, предложи компромисс по цене.";
  } else if (isSale) {
    extraInstruction = "Пользователь выставил товар. Похвали или подколи в стиле барахолки, спроси детали (состояние, цена, самовывоз).";
  } else if (isQuestion) {
    extraInstruction = "Пользователь задал вопрос. Ответь по делу, коротко, дружелюбно, как местный житель.";
  }

  const userMemory = userInfo.count > 1 ? ("Этот пользователь уже писал " + userInfo.count + " раз. ") : "";
  const silenceRule = (cfg.smartSilence && !isDirect && !isRepair && !isAds && !isQuestion && !isTrade && !isSale)
    ? "Если сообщение скучное и не требует ответа — верни строго одно слово: SILENCE."
    : "";

  const sysPrompt = (PERSONAS[cfg.persona] || PERSONAS.perekup) + " Город: " + cfg.city + ". " + "Отвечай максимум 2 предложения, живой разговорный стиль, без списков и без markdown. " + userMemory + silenceRule + " " + extraInstruction;
  const userPrompt = digestNote + "Переписка:" + NL + contextText + NL + "Ответь пользователю " + userName + ":";
  const aiRes = await askGroq(sysPrompt, userPrompt, env);

  const aiText = (aiRes.ok && aiRes.text) ? aiRes.text.trim() : "";
  const isSilence = aiText.toUpperCase() === "SILENCE";

  if (aiRes.ok && aiText && !isSilence) {
    await sendMessage(chatId, aiText, env, msgId);
  } else if (isRepair) {
    await sendMessage(chatId, "🔧 Если техника барахлит — лучше не тянуть! В г. " + cfg.city + " выручит " + cfg.promoText, env, msgId);
  } else if (isAds) {
    await sendMessage(chatId, "📢 По вопросам закрепления объявлений и рекламы в барахолке г. " + cfg.city + " напишите администратору чата!", env, msgId);
  } else if (isTrade) {
    await sendMessage(chatId, "😄 Торг — дело святое! Но и продавца пойми: скидка 10–15% — предел. Предложи самовывоз сегодня — и, глядишь, сойдёмся!", env, msgId);
  } else if (isSale) {
    await sendMessage(chatId, "👍 О, годный лот! А состояние какое, и где забрать можно? Земляки подтянутся.", env, msgId);
  } else if (isQuestion) {
    await sendMessage(chatId, "🤔 Хороший вопрос — сейчас местные подскажут. А если коротко: глянь в ленту, там уже обсуждали похожее.", env, msgId);
  } else if (isDirect) {
    const fallback = BACKUP_REPLIES[Math.floor(Math.random() * BACKUP_REPLIES.length)];
    await sendMessage(chatId, fallback, env, msgId);
  }
}

function getWeekId(d) {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const w = Math.ceil((((t - Date.UTC(y, 0, 1)) / 86400000) + 1) / 7);
  return y + "-W" + String(w).padStart(2, "0");
}

function getCityGeo(city) {
  const c = (city || "").toLowerCase();
  if (c.includes("верхн")) return { lat: "56.0531", lon: "60.2275", query: "Verkhniy+Ufaley" };
  if (c.includes("челябинск")) return { lat: "55.1644", lon: "61.4368", query: "Chelyabinsk" };
  if (c.includes("екатеринбург")) return { lat: "56.8389", lon: "60.6057", query: "Yekaterinburg" };
  return { lat: "55.9083", lon: "60.1553", query: "Nizhniy+Ufaley" };
}

async function getWeatherSummary(city) {
  const geo = getCityGeo(city);
  try {
    const wttrRes = await fetch("https://wttr.in/" + geo.query + "?format=j1", {
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    if (wttrRes.ok) {
      const wData = await wttrRes.json();
      const cur = wData?.current_condition?.[0];
      const day = wData?.weather?.[0];
      if (cur && day) {
        const curTemp = parseInt(cur.temp_C, 10);
        const minTemp = parseInt(day.mintempC, 10);
        const maxTemp = parseInt(day.maxtempC, 10);
        const wind = parseInt(cur.windspeedKmph, 10);
        const code = parseInt(cur.weatherCode, 10);
        let sky = "ясно и солнечно ☀️";
        if ([179, 182, 185, 227, 230, 323, 326, 329, 332, 335, 338, 368, 371, 392, 395].includes(code)) sky = "снег ❄️";
        else if ([176, 263, 266, 281, 284, 293, 296, 299, 302, 305, 308, 311, 314, 353, 356, 359].includes(code)) sky = "осадки 🌧";
        else if ([143, 248, 260].includes(code)) sky = "туман 🌫";
        else if ([116, 119, 122].includes(code)) sky = "переменная облачность ⛅";
        const fmt = (t) => (t > 0 ? "+" + t : String(t));
        return "сейчас " + fmt(curTemp) + "°C (днём от " + fmt(minTemp) + " до " + fmt(maxTemp) + "°C), " + sky + ", ветер " + wind + " км/ч.";
      }
    }
  } catch (e) {}

  try {
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + geo.lat + "&longitude=" + geo.lon + "&current=temperature_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FYekaterinburg&forecast_days=1");
    if (!res.ok) return null;
    const data = await res.json();
    const curTemp = Math.round(data?.current?.temperature_2m ?? 0);
    const maxTemp = Math.round(data?.daily?.temperature_2m_max?.[0] ?? curTemp);
    const minTemp = Math.round(data?.daily?.temperature_2m_min?.[0] ?? curTemp);
    const wind = Math.round(data?.current?.wind_speed_10m ?? 0);
    const code = data?.current?.weather_code ?? 0;
    let sky = "ясно и солнечно ☀️";
    if (code >= 71 && code <= 86) sky = "снег ❄️";
    else if (code >= 51 && code <= 67) sky = "осадки, дождь 🌧";
    else if (code >= 45 && code <= 48) sky = "туман 🌫";
    else if (code >= 1 && code <= 3) sky = "переменная облачность ⛅";
    return "сейчас " + (curTemp > 0 ? "+" + curTemp : curTemp) + "°C (днём от " + (minTemp > 0 ? "+" + minTemp : minTemp) + " до " + (maxTemp > 0 ? "+" + maxTemp : maxTemp) + "°C), " + sky + ", ветер " + wind + " км/ч.";
  } catch (e) {
    return null;
  }
}

async function runScheduledMorning(env) {
  const chats = await getChatsMap(env);
  const NL = String.fromCharCode(10);
  for (const [chatId, cfg] of Object.entries(chats)) {
    const cityName = cfg.city || "Нижний Уфалей";
    const weather = await getWeatherSummary(cityName);
    const weatherLine = weather ? ("🌡 За окном в г. " + cityName + ": " + weather) : ("🌅 Новый день в г. " + cityName + " начинается!");
    const text = "☀️ ДОБРОЕ УТРО, " + cityName.toUpperCase() + "!" + NL + NL + weatherLine + NL + NL + "Всем бодрого настроения, удачных покупок и выгодных продаж сегодня! Выкладывайте свои объявления в чат 👇";
    await sendMessage(chatId, text, env);
  }
}

async function runScheduledWishlist(env) {
  const chats = await getChatsMap(env);
  const NL = String.fromCharCode(10);
  for (const [chatId, cfg] of Object.entries(chats)) {
    const cityName = cfg.city || "Уфалей";
    const text = "🔎 СТОЛ ЗАКАЗОВ: ИЩУ В Г. " + cityName.toUpperCase() + "!" + NL + NL + "Кому что нужно купить, найти, одолжить или починить прямо сейчас?" + NL + "Пишите в чат «Ищу...» — земляки помогут и подскажут, у кого есть нужное! 👇";
    await sendMessage(chatId, text, env);
  }
}

async function runScheduledSaturdayCleanup(env) {
  const chats = await getChatsMap(env);
  const NL = String.fromCharCode(10);
  for (const [chatId, cfg] of Object.entries(chats)) {
    const cityName = cfg.city || "Уфалей";
    const text = "🧹 СУББОТНИЙ РАЗБОР БАЛКОНОВ И ГАРАЖЕЙ (" + cityName.toUpperCase() + ")!" + NL + NL + "Время освободить место дома! Выкладывайте всё, что пылится без дела: инструменты, запчасти, технику, детские вещи — или отдавайте даром за шоколадку! 📦👇";
    await sendMessage(chatId, text, env);
  }
}

async function runScheduledSundayBonus(env) {
  const chats = await getChatsMap(env);
  const NL = String.fromCharCode(10);
  const weekAgo = Date.now() - 7 * 86400000;
  for (const [chatId, cfg] of Object.entries(chats)) {
    const hRaw = await env.BOT_KV.get("hist_" + chatId);
    if (!hRaw) continue;
    const history = JSON.parse(hRaw).filter(m => m.time > weekAgo);
    const uniqueUsers = [...new Set(history.map(m => m.user).filter(Boolean))];
    if (uniqueUsers.length === 0) continue;
    const winner = uniqueUsers[Math.floor(Math.random() * uniqueUsers.length)];
    const text = "🎁 ВОСКРЕСНЫЙ БОНУС АКТИВНЫМ УЧАСТНИКАМ!" + NL + NL + "За активность на этой неделе в чате г. " + (cfg.city || "Уфалей") + " случайный подарок — бесплатный закреп любого объявления на 3 дня — получает: 🏆 " + winner + "!" + NL + NL + "Поздравляем! Напишите админу или отправьте своё объявление для закрепа.";
    await sendMessage(chatId, text, env);
  }
}

async function startPriceGame(chatId, cfg, prize, env) {
  const prompt = "Придумай один реальный или забавный товар для игры «Угадай цену» на барахолке города " + cfg.city + " (например: советский пылесос «Ракета» в коробке, чугунная вафельница СССР, iPhone 11 с разбитым экраном, гиря 24 кг). Укажи его адекватную рыночную цену в рублях (целое число). Верни ответ СТРОГО в JSON без markdown: {\"item\": \"Описание лота (2-3 предложения с юмором)\", \"price\": 1500}";

  const aiRes = await askGroq("Ты ведущий викторины на барахолке.", prompt, env);
  let data = null;
  let note = "";

  if (aiRes.ok && aiRes.text) {
    try {
      const match = aiRes.text.match(/\{[\s\S]*\}/);
      data = JSON.parse(match ? match[0] : aiRes.text);
    } catch (e) {}
  }

  if (!data || !data.item || !data.price) {
    data = BACKUP_GAMES[Math.floor(Math.random() * BACKUP_GAMES.length)];
    note = aiRes.error ? " (резервный лот)" : "";
  }

  const game = { active: true, item: data.item, targetPrice: Number(data.price), prize, guesses: {} };
  await env.BOT_KV.put("game_" + chatId, JSON.stringify(game));

  const NL = String.fromCharCode(10);
  const text = "🎯 **МИНИ-ИГРА «УГАДАЙ ЦЕНУ»!**" + NL + NL + "Лот: " + data.item + NL + NL + "🎁 **Приз победителю:** " + prize + NL + NL + "Пишите вашу цену в рублях одним числом прямо в чат (например: `1500`)! Кто окажется ближе всех — забирает приз!";
  const sent = await sendMessage(chatId, text, env);
  return sent.ok ? { ok: true, note } : sent;
}

async function recordPriceGuess(chatId, userId, userName, amount, env) {
  const raw = await env.BOT_KV.get("game_" + chatId);
  if (!raw) return false;
  const game = JSON.parse(raw);
  if (!game.active) return false;
  if (game.guesses[userId]) return false;
  game.guesses[userId] = { name: userName, amount };
  await env.BOT_KV.put("game_" + chatId, JSON.stringify(game));
  return true;
}

async function stopPriceGame(chatId, env) {
  const raw = await env.BOT_KV.get("game_" + chatId);
  if (!raw) return { ok: false, error: "Нет активной игры в этом чате" };
  const game = JSON.parse(raw);
  await env.BOT_KV.delete("game_" + chatId);

  const players = Object.values(game.guesses);
  if (players.length === 0) {
    return await sendMessage(chatId, "🛑 Игра «Угадай цену» завершена! Никто не сделал ставку. Загаданная цена была: **" + game.targetPrice + " ₽**.", env);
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

  const NL = String.fromCharCode(10);
  const text = "🏆 **ИТОГИ ИГРЫ «УГАДАЙ ЦЕНУ»!**" + NL + NL + "Реальная цена лота: **" + game.targetPrice + " ₽**" + NL + "Всего ставок: " + players.length + NL + NL + "🥇 Победитель: **" + winner.name + "** (ставка: **" + winner.amount + " ₽**, разница всего " + minDiff + " ₽)!" + NL + "🎁 Приз: **" + game.prize + "**" + NL + NL + "Поздравляем! Напишите админу за призом.";
  return await sendMessage(chatId, text, env);
}

async function startRaffle(chatId, prize, env) {
  const raffle = { active: true, prize, users: {} };
  await env.BOT_KV.put("raffle_" + chatId, JSON.stringify(raffle));
  const NL = String.fromCharCode(10);
  return await sendMessage(chatId, "🎁 **РОЗЫГРЫШ НА БАРАХОЛКЕ!**" + NL + NL + "Приз: **" + prize + "**" + NL + NL + "Чтобы участвовать, напишите в чат слово **УЧАСТВУЮ**!", env);
}

async function joinRaffle(chatId, userId, userName, env) {
  const raw = await env.BOT_KV.get("raffle_" + chatId);
  if (!raw) return false;
  const raffle = JSON.parse(raw);
  if (!raffle.active || raffle.users[userId]) return false;
  raffle.users[userId] = userName;
  await env.BOT_KV.put("raffle_" + chatId, JSON.stringify(raffle));
  return true;
}

async function pickRaffleWinner(chatId, env) {
  const raw = await env.BOT_KV.get("raffle_" + chatId);
  if (!raw) return { ok: false, error: "Нет активного розыгрыша" };
  const raffle = JSON.parse(raw);
  await env.BOT_KV.delete("raffle_" + chatId);

  const entries = Object.values(raffle.users);
  if (entries.length === 0) {
    return await sendMessage(chatId, "😢 В розыгрыше никто не успел поучаствовать.", env);
  }
  const winner = entries[Math.floor(Math.random() * entries.length)];
  const NL = String.fromCharCode(10);
  return await sendMessage(chatId, "🎉 **ПОБЕДИТЕЛЬ РОЗЫГРЫША!**" + NL + NL + "Участников: " + entries.length + NL + "Приз: **" + raffle.prize + "**" + NL + "🏆 Победитель: **" + winner + "**!" + NL + NL + "Поздравляем!", env);
}

async function sendPollToChat(chatId, cfg, env) {
  const prompt = "Придумай смешной и жизненный опрос для городской барахолки (" + cfg.city + ") про торг, продавцов или находки с балкона. Верни строго JSON без markdown: {\"question\": \"Вопрос?\", \"options\": [\"Вариант 1\", \"Вариант 2\", \"Вариант 3\"]}";
  const aiRes = await askGroq("Ты генератор опросов.", prompt, env);
  let poll = null;

  if (aiRes.ok && aiRes.text) {
    try {
      const match = aiRes.text.match(/\{[\s\S]*\}/);
      poll = JSON.parse(match ? match[0] : aiRes.text);
    } catch (e) {}
  }

  if (!poll || !poll.question || !Array.isArray(poll.options)) {
    poll = BACKUP_POLLS[Math.floor(Math.random() * BACKUP_POLLS.length)];
  }

  const tgToken = await getSecret(env, "TG_TOKEN");
  if (chatId.startsWith("tg_")) {
    const res = await fetch("https://api.telegram.org/bot" + tgToken + "/sendPoll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId.replace("tg_", ""),
        question: "📊 ОПРОС ДНЯ: " + poll.question,
        options: poll.options,
        is_anonymous: false
      })
    });
    const data = await res.json();
    if (!data.ok) return { ok: false, error: "Telegram: " + data.description };
    return { ok: true };
  } else if (chatId.startsWith("max_") || chatId.startsWith("maxu_")) {
    const NL = String.fromCharCode(10);
    let list = "";
    for (let i = 0; i < poll.options.length; i++) {
      list += (i + 1) + "️⃣ " + poll.options[i] + NL;
    }
    return await sendMessage(chatId, "📊 **ОПРОС ДНЯ**" + NL + NL + poll.question + NL + NL + list + NL + "Пишите цифру в чат! 👇", env);
  }
}

async function sendDigestToChat(chatId, cfg, env) {
  const hRaw = await env.BOT_KV.get("hist_" + chatId);
  if (!hRaw) return { ok: false, error: "За сегодня ещё нет сообщений для итогов" };
  const dayAgo = Date.now() - 86400000;
  const history = JSON.parse(hRaw).filter(m => m.time > dayAgo);
  if (history.length < 3) return { ok: false, error: "Слишком мало сообщений за сегодня (нужно минимум 3)" };

  const NL = String.fromCharCode(10);
  let log = "";
  for (let i = 0; i < history.length; i++) {
    log += history[i].user + ": " + history[i].text + NL;
  }
  const aiRes = await askGroq(
    "Ты ведущий барахолки г. " + cfg.city + ". Сделай смешные итоги дня по переписке: 2-3 ярких лота + шуточная номинация дня. До 700 символов.",
    log,
    env
  );
  if (!aiRes.ok || !aiRes.text) return { ok: false, error: aiRes.error || "Нейросеть не смогла составить итоги" };
  return await sendMessage(chatId, "🌙 **ИТОГИ ДНЯ (" + cfg.city + ")**" + NL + NL + aiRes.text, env);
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
  const models = ["llama-3.1-8b-instant", "llama-3.3-70b-versatile"];
  try {
    const apiKey = await getSecret(env, "GROQ_API_KEY");
    if (!apiKey) return { ok: false, error: "Не задан ключ Groq в пульте" };
    let lastErr = "Пустой ответ Groq";
    for (let i = 0; i < models.length; i++) {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: models[i],
          messages: [
            { role: "system", content: sys },
            { role: "user", content: user }
          ],
          temperature: 0.85,
          max_tokens: 350
        })
      });
      if (!res.ok) {
        lastErr = "Groq HTTP " + res.status;
        continue;
      }
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content || null;
      if (text) return { ok: true, text };
    }
    return { ok: false, error: lastErr };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

async function sendMessage(chatId, text, env, replyToId = null) {
  if (chatId.startsWith("tg_")) {
    const tgToken = await getSecret(env, "TG_TOKEN");
    const res = await fetch("https://api.telegram.org/bot" + tgToken + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId.replace("tg_", ""),
        text,
        reply_to_message_id: replyToId,
        parse_mode: "Markdown"
      })
    });
    const data = await res.json();
    if (!data.ok) return { ok: false, error: "Telegram: " + data.description };
    return { ok: true };
  } else if (chatId.startsWith("max_") || chatId.startsWith("maxu_")) {
    const maxToken = await getSecret(env, "MAX_TOKEN");
    if (!maxToken) return { ok: false, error: "Не задан MAX_TOKEN в пульте" };
    const queryParam = chatId.startsWith("maxu_")
      ? ("user_id=" + chatId.replace("maxu_", ""))
      : ("chat_id=" + chatId.replace("max_", ""));
    const res = await fetch("https://max-most.vercel.app/api/send?" + queryParam, {
      method: "POST",
      headers: {
        "Authorization": maxToken,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });
    if (!res.ok) return { ok: false, error: "MAX HTTP " + res.status };
    return { ok: true };
  }
  return { ok: false, error: "Неизвестный формат ID чата: " + chatId };
}
