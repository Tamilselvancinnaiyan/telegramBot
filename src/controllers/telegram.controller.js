import axios from 'axios';

// Telegram Bot Configuration
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_API_URL = `https://api.telegram.org/bot${BOT_TOKEN}`;

export const telegramController = (req, res) => {
  const users = [
    { id: 1, name: "Thamizh" },
    { id: 2, name: "John" },
  ];
  res.json({ success: true, data: users });
};

// Basic Text Message
export const telegramSendMessage = async (req, res) => {
  try {
    const { chat_id, text, parse_mode = "HTML", disable_web_page_preview = false } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendMessage`, {
      chat_id,
      text,
      parse_mode,
      disable_web_page_preview
    });

    res.json({ 
      success: true, 
      message: `Message sent to ${chat_id}: ${text}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Send Message with Reply Keyboard
export const telegramSendMessageWithKeyboard = async (req, res) => {
  try {
    const { 
      chat_id, 
      text, 
      keyboard, 
      resize_keyboard = true, 
      one_time_keyboard = true 
    } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendMessage`, {
      chat_id,
      text,
      reply_markup: {
        keyboard,
        resize_keyboard,
        one_time_keyboard
      }
    });

    res.json({ 
      success: true, 
      message: `Message with keyboard sent to ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Send Message with Inline Buttons
export const telegramSendMessageWithInlineButtons = async (req, res) => {
  try {
    const { chat_id, text, inline_keyboard } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendMessage`, {
      chat_id,
      text,
      reply_markup: {
        inline_keyboard
      }
    });

    res.json({ 
      success: true, 
      message: `Message with inline buttons sent to ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Send Photo
export const telegramSendPhoto = async (req, res) => {
  try {
    const { chat_id, photo, caption, parse_mode = "HTML" } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendPhoto`, {
      chat_id,
      photo,
      caption,
      parse_mode
    });

    res.json({ 
      success: true, 
      message: `Photo sent to ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Send Document
export const telegramSendDocument = async (req, res) => {
  try {
    const { chat_id, document, caption, parse_mode = "HTML" } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendDocument`, {
      chat_id,
      document,
      caption,
      parse_mode
    });

    res.json({ 
      success: true, 
      message: `Document sent to ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Send Location
export const telegramSendLocation = async (req, res) => {
  try {
    const { chat_id, latitude, longitude } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendLocation`, {
      chat_id,
      latitude,
      longitude
    });

    res.json({ 
      success: true, 
      message: `Location sent to ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Send Contact
export const telegramSendContact = async (req, res) => {
  try {
    const { chat_id, phone_number, first_name, last_name } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendContact`, {
      chat_id,
      phone_number,
      first_name,
      last_name
    });

    res.json({ 
      success: true, 
      message: `Contact sent to ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Send Poll
export const telegramSendPoll = async (req, res) => {
  try {
    const { chat_id, question, options, is_anonymous = true, type = "regular" } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/sendPoll`, {
      chat_id,
      question,
      options,
      is_anonymous,
      type
    });

    res.json({ 
      success: true, 
      message: `Poll sent to ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Delete Message
export const telegramDeleteMessage = async (req, res) => {
  try {
    const { chat_id, message_id } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/deleteMessage`, {
      chat_id,
      message_id
    });

    res.json({ 
      success: true, 
      message: `Message ${message_id} deleted from ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Edit Message Text
export const telegramEditMessageText = async (req, res) => {
  try {
    const { chat_id, message_id, text, parse_mode = "HTML" } = req.body;

    const response = await axios.post(`${TELEGRAM_API_URL}/editMessageText`, {
      chat_id,
      message_id,
      text,
      parse_mode
    });

    res.json({ 
      success: true, 
      message: `Message ${message_id} edited in ${chat_id}`,
      telegram_response: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Get Chat Information
export const telegramGetChat = async (req, res) => {
  try {
    const { chat_id } = req.params;

    const response = await axios.post(`${TELEGRAM_API_URL}/getChat`, {
      chat_id
    });

    res.json({ 
      success: true, 
      chat_info: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};

// Get Updates (for webhook testing)
export const telegramGetUpdates = async (req, res) => {
  try {
    const response = await axios.get(`${TELEGRAM_API_URL}/getUpdates`);

    res.json({ 
      success: true, 
      updates: response.data 
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.response?.data?.description || error.message
    });
  }
};