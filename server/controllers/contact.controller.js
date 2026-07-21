import { Contact } from '../models/Contact.js';

export const submitContactForm = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const contact = await Contact.create({ name, email, subject, message });
    res.status(201).json({ success: true, contact, message: 'Message sent successfully' });
  } catch (error) {
    next(error);
  }
};

export const getContactMessages = async (req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, messages });
  } catch (error) {
    next(error);
  }
};

export const markMessageAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const message = await Contact.findByIdAndUpdate(id, { isRead: true }, { new: true });
    if (!message) {
      const error = new Error('Message not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ success: true, message });
  } catch (error) {
    next(error);
  }
};
