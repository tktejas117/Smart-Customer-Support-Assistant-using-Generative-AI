import express from 'express';
import * as ticketController from '../controllers/ticketController.js';

const router = express.Router();

// GET all tickets
router.get('/', ticketController.getAllTickets);

// POST create new ticket
router.post('/', ticketController.createTicket);

// GET ticket by ID
router.get('/:id', ticketController.getTicketById);

// PUT update ticket
router.put('/:id', ticketController.updateTicket);

// POST analyze ticket by ID
router.post('/:id/analyze', ticketController.analyzeTicketById);

// DELETE ticket
router.delete('/:id', ticketController.deleteTicket);

export default router;
