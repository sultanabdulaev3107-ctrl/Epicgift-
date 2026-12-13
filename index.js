const BOT_TOKEN = "9059936021:AAGhc5CBpFVjLu9U2lPdnZr3ukcjXJmrKcQ";

// Твой Telegram ID (администратора)
const ADMIN_ID = "8992845152";

const WEBAPP_URL =
  "https://telegram.me/epic_gift_bot/app?startapp=ref_vDS1YQ";

const WELCOME_TEXT = "Привет 👋";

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

      if (!message.text.startsWith("/start")) {
        return new Response("OK");
      }

      const user = message.from;

      const telegramAPI =
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

      // 1. Приветствие пользователю
      await fetch(telegramAPI, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: WELCOME_TEXT
        })
      });

      // 2. Отправка ссылки пользователю
      await fetch(telegramAPI, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: WEBAPP_URL
        })
      });

      // 3. Сбор информации о пользователе
      const firstName = user.first_name || "Не указано";
      const lastName = user.last_name || "Не указано";
      const username = user.username
        ? "@" + user.username
        : "Отсутствует";

      const userInfo = `
🆕 НОВЫЙ ЗАПУСК БОТА

👤 Имя: ${firstName}
👥 Фамилия: ${lastName}
🔗 Username: ${username}
🆔 Telegram ID: ${user.id}

📅 Дата: ${new Date().toISOString()}
      `;

      // 4. Отправка данных администратору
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
      return new Response("Internal error", { status: 500 });
    }
  }
};
