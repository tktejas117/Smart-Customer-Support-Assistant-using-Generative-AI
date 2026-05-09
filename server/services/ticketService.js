import Ticket from '../models/Ticket.js';

export const getAllTickets = async () => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    return tickets;
  } catch (error) {
    throw new Error(`Failed to fetch tickets: ${error.message}`);
  }
};

export const getTicketById = async (id) => {
  try {
    const ticket = await Ticket.findById(id);
    if (!ticket) {
      const error = new Error('Ticket not found');
      error.statusCode = 404;
      throw error;
    }
    return ticket;
  } catch (error) {
    throw error;
  }
};

export const createTicket = async (ticketData) => {
  try {
    const ticket = new Ticket(ticketData);
    await ticket.save();
    return ticket;
  } catch (error) {
    if (error.name === 'ValidationError') {
      const validationError = new Error(`Validation Error: ${error.message}`);
      validationError.statusCode = 400;
      throw validationError;
    }
    throw new Error(`Failed to create ticket: ${error.message}`);
  }
};

export const updateTicket = async (id, updateData) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!ticket) {
      const error = new Error('Ticket not found');
      error.statusCode = 404;
      throw error;
    }
    return ticket;
  } catch (error) {
    if (error.name === 'ValidationError') {
      const validationError = new Error(`Validation Error: ${error.message}`);
      validationError.statusCode = 400;
      throw validationError;
    }
    throw error;
  }
};

export const deleteTicket = async (id) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(id);
    if (!ticket) {
      const error = new Error('Ticket not found');
      error.statusCode = 404;
      throw error;
    }
    return ticket;
  } catch (error) {
    throw error;
  }
};
