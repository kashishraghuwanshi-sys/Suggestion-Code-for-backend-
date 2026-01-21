import { addQuestion, getAllQuestions } from '../controllers/question.controller.js';
import express from "express";
const router = express.Router();
router.post('/', addQuestion);
router.get('/', getAllQuestions);
export default router;