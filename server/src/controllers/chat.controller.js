import * as chatService from "../services/chat.service.js";

export async function createChat(req, res) {
  const chat = await chatService.createChatReply(req.user._id, {
    projectId: req.body.projectId,
    message: req.body.message
  });
  res.status(201).json(chat);
}

export async function listChats(req, res) {
  const chats = await chatService.listChats(req.user._id, req.query.projectId);
  res.json(chats);
}
