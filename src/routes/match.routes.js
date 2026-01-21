import express from 'express';
import { getMatchesForUser } from '../controllers/match.controller.js';
const router = express.Router();
router.get('/:userId', getMatchesForUser);
export default router;