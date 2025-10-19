import express from 'express';
import { createEvent, listEvents, getEventByUser, updateEvent, getEventLogs } from '../controllers/eventController.js';

const router = express.Router();

router.post('/create-event', createEvent);
router.get('/get-events', listEvents);
router.get('/get-event/:eventId', getEventByUser);
router.put('/update-event/:eventId', updateEvent);
router.get('/event-logs/:eventId', getEventLogs);

export default router;