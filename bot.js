const TelegramBot = require("node-telegram-bot-api");
const token = "8516551146:AAE3H8Bxt8ArNBP-VOfrWlb0tIx0Xxt2q0g";
const bot = new TelegramBot(token, { polling: true });

// Путь к вашей картинке
const imagePath = "./image.png";

// Ссылка на ваше web-приложение
const appUrl = "https://sartovakhmed-eldik-daily-report-c3a3.twc1.net/";

// Ссылка на бота
const botLink = "https://t.me/ourEraFinance_bot";

// Обработка команды /start
bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from.first_name || "друг";

  const welcomeText = `
👋 Привет, ${name}! Добро пожаловать в Eldik tagline report!

📌 Ежедневный отчёт по выручке для владельца: 
Кассир вводит выручку за смену по типам оплаты (наличные, карта, QR) и суммы возвратов. 
В конце дня система автоматически формирует краткий отчёт и отправляет его владельцу в WhatsApp или Telegram. 
Отчёт показывает количество чеков, общую выручку, распределение по типам оплаты и итог с учётом возвратов. 

📌 Сбор оплаты «в складчину» за один чек: Позволяет друзьям делить оплату в маленьком кафе/ларьке. 
Чек можно разбить на равные или индивидуальные доли. Каждому участнику выдаётся уникальная ссылка или QR-код для оплаты своей части. 
Продавец видит, кто оплатил, а кто нет, прямо в системе. 

🎯 Цель проекта: Сделать процессы оплаты и контроля выручки быстрыми, прозрачными и удобными как для владельцев, так и для клиентов.

👇 Нажмите кнопку ниже, чтобы открыть приложение или бота:
`;

  try {
    await bot.sendPhoto(chatId, imagePath, {
      caption: welcomeText,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "Открыть приложение", url: appUrl }],
          [{ text: "Перейти к боту @ourEraFinance_bot", url: botLink }],
          [
            { text: "Помощь", callback_data: "help" },
            { text: "Контакты", callback_data: "contacts" },
          ],
        ],
      },
    });
  } catch (error) {
    console.error("Ошибка при отправке фото:", error);
    bot.sendMessage(chatId, "Произошла ошибка при отправке приветствия.");
  }
});

// Обработка кнопок inline
bot.on("callback_query", (query) => {
  const chatId = query.message.chat.id;

  if (query.data === "help") {
    bot.sendMessage(
      chatId,
      "Доступные команды:\n/report — получить отчёт\n/pay — собрать оплату"
    );
  } else if (query.data === "contacts") {
    bot.sendMessage(
      chatId,
      "Телефон: +996 990 420-350\nEmail: akhmedturan@gmail.com"
    );
  }

  // Убираем "часики" Telegram после нажатия кнопки
  bot.answerCallbackQuery(query.id);
});

// Команда /help
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    `
Доступные команды:
📊 /report — получить ежедневный отчёт
💰 /pay — собрать оплату
ℹ️ /help — показать это сообщение
`
  );
});
