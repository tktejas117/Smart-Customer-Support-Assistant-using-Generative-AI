import * as ticketService from '../services/ticketService.js';
import { analyzeTicket } from '../services/openaiService.js';

export const getAllTickets = async (req, res, next) => {
  try {
    const tickets = await ticketService.getAllTickets();
    res.status(200).json({
      success: true,
      data: tickets,
      count: tickets.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getTicketById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ticket = await ticketService.getTicketById(id);
    res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

export const createTicket = async (req, res, next) => {
  try {
    const { title, description, customerName, email, priority, sentiment } = req.body;

    if (!title || !description || !customerName || !email) {
      const error = new Error('Missing required fields: title, description, customerName, email');
      error.statusCode = 400;
      throw error;
    }

    // Analyze ticket with OpenAI
    const aiAnalysis = await analyzeTicket(description);

    const ticketData = {
      title,
      description,
      customerName,
      email,
      priority: priority || aiAnalysis.priority,
      sentiment: sentiment || aiAnalysis.sentiment,
      aiSummary: aiAnalysis.summary,
      aiReply: aiAnalysis.suggested_reply,
    };

    const ticket = await ticketService.createTicket(ticketData);
    res.status(201).json({
      success: true,
      message: 'Ticket created successfully',
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const ticket = await ticketService.updateTicket(id, updateData);
    res.status(200).json({
      success: true,
      message: 'Ticket updated successfully',
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

export const analyzeTicketById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Get the ticket first
    const ticket = await ticketService.getTicketById(id);

    // Analyze with OpenAI
    const aiAnalysis = await analyzeTicket(ticket.description);

    // Update the ticket with AI analysis
    const updateData = {
      aiSummary: aiAnalysis.summary,
      aiReply: aiAnalysis.suggested_reply,
      sentiment: aiAnalysis.sentiment,
      priority: aiAnalysis.priority,
    };

    const updatedTicket = await ticketService.updateTicket(id, updateData);

    res.status(200).json({
      success: true,
      message: 'Ticket analyzed successfully',
      data: updatedTicket,
      analysis: aiAnalysis,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ticket = await ticketService.deleteTicket(id);
    res.status(200).json({
      success: true,
      message: 'Ticket deleted successfully',
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};
