import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";

dotenv.config();

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: false });
const userState = new Map();

const mockAppointments = {
  APT1001: { name: "John Doe", status: "Confirmed" },
  APT1002: { name: "Jane Smith", status: "Confirmed" },
  APT1003: { name: "Bob Lee", status: "Completed" }
};

export const handleWebhook = async (req, res) => {
  try {
    const update = req.body;
    console.log(" Incoming Telegram update:", JSON.stringify(update, null, 2));

    if (update.callback_query) {
      const chatId = update.callback_query.message.chat.id;
      const action = update.callback_query.data;

      console.log(" Callback received:", action, "from chat:", chatId);

      if (action === "get_appointment") {
        userState.set(chatId, "checking_status");
        await bot.sendMessage(chatId, "Please enter your *Appointment ID* to check the status.", {
          parse_mode: "Markdown"
        });
      } else if (action === "cancel_booking") {
        userState.set(chatId, "awaiting_cancel_id");
        await bot.sendMessage(chatId, " Please provide your *Appointment ID* to cancel:", {
          parse_mode: "Markdown"
        });
      } else if (action === "help") {
        await bot.sendMessage(
          chatId,
          " You can:\n\n *Check Appointment* - see your booking status\n *Cancel Booking* - cancel your existing appointment\n\nJust click one of the options above!",
          { parse_mode: "Markdown" }
        );
      }

      await bot.answerCallbackQuery(update.callback_query.id);
      return res.sendStatus(200);
    }

    if (!update.message) return res.sendStatus(200);

    const chatId = update.message.chat.id;
    const text = update.message.text?.trim();
    const state = userState.get(chatId);

    if (text.toLowerCase() === "hi" || text === "/start") {
      userState.set(chatId, "awaiting_choice");

      await bot.sendMessage(chatId, "👋 Hey there! What would you like to do today?", {
        reply_markup: {
          inline_keyboard: [
            [
              { text: "Get Appointment Details", callback_data: "get_appointment" },
              { text: "Cancel Booking", callback_data: "cancel_booking" }
            ],
            [{ text: "Help", callback_data: "help" }]
          ]
        }
      });

      return res.sendStatus(200);
    }


    if (state === "checking_status") {
      const appointment = mockAppointments[text];
      if (appointment) {
        await bot.sendMessage(
          chatId,
          `📅 Appointment *${text}*\n👤 Patient: ${appointment.name}\n Status: ${appointment.status}`,
          { parse_mode: "Markdown" }
        );
      } else {
        await bot.sendMessage(chatId, " Appointment not found. Please check your ID.");
      }
      userState.delete(chatId);
    }

    else if (state === "awaiting_cancel_id") {
      const appointment = mockAppointments[text];
      if (appointment) {
        appointment.status = "Cancelled";
        await bot.sendMessage(
          chatId,
          ` Appointment *${text}* has been successfully cancelled.`,
          { parse_mode: "Markdown" }
        );
      } else {
        await bot.sendMessage(chatId, " Invalid appointment ID. Please try again.");
      }
      userState.delete(chatId);
    }

    res.sendStatus(200);
  } catch (error) {
    console.error(" Webhook Error:", error);
    res.sendStatus(500);
  }
};
