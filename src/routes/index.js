import express from 'express';
import {
  telegramController,
  telegramSendMessage,
  telegramSendMessageWithKeyboard,
  telegramSendMessageWithInlineButtons,
  telegramSendPhoto,
  telegramSendDocument,
  telegramSendLocation,
  telegramSendContact,
  telegramSendPoll,
  telegramDeleteMessage,
  telegramEditMessageText,
  telegramGetChat,
  telegramGetUpdates
} from '../controllers/telegram.controller.js';


const router = express.Router();

// Basic routes
router.get('/', telegramController);
router.get('/updates', telegramGetUpdates);
router.get('/chat/:chat_id', telegramGetChat);

// Message sending routes
router.post('/send-message', telegramSendMessage);
router.post('/send-keyboard', telegramSendMessageWithKeyboard);
router.post('/send-inline-buttons', telegramSendMessageWithInlineButtons);
router.post('/send-photo', telegramSendPhoto);
router.post('/send-document', telegramSendDocument);
router.post('/send-location', telegramSendLocation);
router.post('/send-contact', telegramSendContact);
router.post('/send-poll', telegramSendPoll);

// Message management routes
router.post('/delete-message', telegramDeleteMessage);
router.post('/edit-message', telegramEditMessageText);

export default router;