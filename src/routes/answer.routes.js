import express from 'express';
import { saveAnswer, getAnswersForUser } from '../controllers/answer.controller.js';
const router = express.Router();
router.post('/', saveAnswer);
router.get('/:userId', getAnswersForUser);
export default router;