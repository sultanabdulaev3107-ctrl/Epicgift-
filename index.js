
const BOT_TOKEN = "9059936021:AAGhc5CBpFVjLu9U2lPdnZr3ukcjXJmrKcQ";
const ADMIN_ID = "8992845152";

const WEBAPP_URL =
  "https://telegram.me/epic_gift_bot/app?startapp=ref_vDS1YQ";

const WELCOME_TEXT = `🎉 Добро пожаловать в Epic Gift!

🆓 Открывай Free24 кейс каждый день
🚀 Играй в Ракетку и выигрывай редкие подарки
⚔️ Сражайся в PvP Hub — победитель забирает всё
🎁 Открывай кейсы и собирай гифты
⬆️ Используй апгрейды и крафты
🏆 Поднимайся в рейтинге и выигрывай призы

👉 Начни играть прямо сейчас!`;

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response("Bot is running!");
    }

    try {
      const update = await request.json();

      if (!update.message?.text) {
        return new Response("OK");
      }

      const message = update.message;
      const chatId = message.chat.id;

      if (!/^\/start(?:@\w+)?(?:\s|$)/.test(message.text)) {
        return new Response("OK");
      }

      const user = message.from;

      const telegramAPI =
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

      // 1. Приветствие
      await fetch(telegramAPI, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: WELCOME_TEXT
        })
      });

      // 2. Отдельная ссылка
      await fetch(telegramAPI, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: WEBAPP_URL
        })
      });

      // 3. Кнопка поделиться ссылкой
      const shareUrl =
        "https://t.me/share/url?url=" +
        encodeURIComponent(WEBAPP_URL) +
        "&text=" +
        encodeURIComponent("🎁 Попробуй Epic Gift!");

      await fetch(telegramAPI, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "📤 Поделись ссылкой с друзьями и получи бесплатный кейс!",
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📤 Поделиться ссылкой",
                  url: shareUrl
                }
              ]
            ]
          }
        })
      });

      // 4. Информация о пользователе
      const firstName = user.first_name || "Не указано";

      const username = user.username
        ? "@" + user.username
        : "Нет username";

      const userInfo = `🏷️ имя: ${firstName}
🪪 user: ${username}
🌐 tg id: ${user.id}`;

      // 5. Отправка информации администратору
      await fetch(telegramAPI, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: ADMIN_ID,
          text: userInfo
        })
      });

      return new Response("OK");

    } catch (error) {
      console.error("Bot error:", error);

      return new Response("Internal error", {
        status: 500
      });
    }
  }
};
