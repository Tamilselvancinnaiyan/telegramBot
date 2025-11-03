import dotenv from "dotenv";
dotenv.config();

import TelegramBot from "node-telegram-bot-api";

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const SERVER_URL = process.env.SERVER_URL;

console.log("🔑 Telegram Bot Token:", TOKEN ? "✅ Present" : "❌ Missing", TOKEN);
console.log("🌐 Server URL:", SERVER_URL ? "✅ Present" : "❌ Missing", SERVER_URL);

// ✅ Validate environment variables
if (!TOKEN) {
  throw new Error("❌ TELEGRAM_BOT_TOKEN not found in environment variables!");
}

if (!SERVER_URL) {
  throw new Error("❌ SERVER_URL not found in environment variables!");
}

console.log("🔧 Initializing bot with token:", TOKEN ? "✅ Present" : "❌ Missing");
console.log("🌐 Server URL:", SERVER_URL);

const bot = new TelegramBot(TOKEN, { 
  polling: false // Important: disable polling when using webhooks
});

// ✅ Async function to setup webhook with better error handling
const setupWebhook = async () => {
  try {
    const webhookUrl = `${SERVER_URL}/webhook`;
    console.log(`🔄 Setting webhook to: ${webhookUrl}`);
    
    const result = await bot.setWebHook(webhookUrl);
    console.log("✅ Webhook set successfully:", result);
    
    // Verify webhook info
    const webhookInfo = await bot.getWebHookInfo();
    console.log("📊 Webhook info:", JSON.stringify(webhookInfo, null, 2));
    
  } catch (error) {
    console.error("❌ Error setting webhook:", error.message);
    console.log("💡 Troubleshooting tips:");
    console.log("1. Check if BOT_TOKEN is valid");
    console.log("2. Ensure SERVER_URL is accessible via HTTPS");
    console.log("3. Verify your server is running and port is open");
  }
};

// ✅ Setup Bot Commands with error handling
const setupBotCommands = async () => {
  try {
    await bot.setMyCommands([
      { command: "start", description: "Start the bot" },
      { command: "help", description: "Get help info" },
      { command: "menu", description: "Show available options" },
    ]);
    console.log("✅ Bot commands set successfully");
  } catch (error) {
    console.error("❌ Error setting bot commands:", error.message);
  }
};

// ✅ Initialize everything
const initializeBot = async () => {
  await setupWebhook();
  await setupBotCommands();
};

// Call initialization
initializeBot();

// 🧠 Message handlers
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "👋 Welcome! Type /menu to see what I can do.");
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "📘 Available commands:\n/start\n/help\n/menu");
});

bot.onText(/\/menu/, (msg) => {
  const chatId = msg.chat.id;
  const options = {
    reply_markup: {
      inline_keyboard: [
        [{ text: "🗓️ View Slots", callback_data: "view_slots" }],
        [{ text: "📅 Book Appointment", callback_data: "book_now" }],
        [{ text: "📞 Contact Support", callback_data: "contact_support" }],
      ],
    },
  };
  bot.sendMessage(chatId, "Choose an option below 👇", options);
});

bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  switch (query.data) {
    case "view_slots":
      await bot.sendMessage(chatId, "🕒 Available slots:\n10:00 AM\n11:30 AM\n02:00 PM");
      break;
    case "book_now":
      await bot.sendMessage(chatId, "📅 Please send your preferred date and time.");
      break;
    case "contact_support":
      await bot.sendMessage(chatId, "📞 Contact us at: support@example.com");
      break;
    default:
      await bot.sendMessage(chatId, "⚠️ Unknown option, please use /menu again.");
  }
  await bot.answerCallbackQuery(query.id);
});

// ✅ Webhook endpoint handler
const telegramWebhook = (req, res) => {
  console.log("📨 Received webhook update");
  bot.processUpdate(req.body);
  res.sendStatus(200);
};

// ✅ Send plain message via API
const sendMessage = async (req, res) => {
  const { chatId, text } = req.body;
  try {
    await bot.sendMessage(chatId, text);
    res.json({ success: true });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ Send booking options manually
const sendBookingOptions = async (req, res) => {
  const { chatId } = req.body;
  try {
    await bot.sendMessage(chatId, "Choose your booking option:", {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🔍 View Slots", callback_data: "view_slots" }],
          [{ text: "📅 Book Now", callback_data: "book_now" }],
        ],
      },
    });
    res.json({ success: true });
  } catch (error) {
    console.error("Error sending booking options:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ Correct exports - all functions are now defined
export { 
  bot, 
  telegramWebhook,
  sendMessage, 
  sendBookingOptions 
};
export default bot;