import express from 'express';
import { createProfile, getProfiles } from '../controllers/profileController.js';

const router = express.Router();

router.post('/create-profile', createProfile);
router.get('/get-profiles', getProfiles);

export default router;