
const BOT_TOKEN = "ВСТАВЬ_СЮДА_ТОКЕН_БОТА";

const WEBAPP_URL =
  "https://telegram.me/epic_gift_bot/app?startapp=ref_vDS1YQ";

const WELCOME_TEXT = "Привет 👋";

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response("Telegram bot is running!");
    }

    try {
      const update = await request.json();

      if (!update.message?.text) {
        return new Response("OK");
      }

      const chatId = update.message.chat.id;
      const message = update.message.text;

      if (message.startsWith("/start")) {
        const telegramAPI =
          `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

        // Первое сообщение
        await fetch(telegramAPI, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: WELCOME_TEXT
          })
        });

        // Второе сообщение
        await fetch(telegramAPI, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: WEBAPP_URL,
            disable_web_page_preview: false
          })
        });
      }

      return new Response("OK");

    } catch (error) {
      return new Response("Internal error", { status: 500 });
    }
  }
};
