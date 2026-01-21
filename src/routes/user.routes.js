import express from 'express';
import { createUser, getUserById, listUsers } from '../controllers/user.controller.js';
const router = express.Router();
router.post('/', createUser);
router.get('/:id', getUserById);
router.get('/', listUsers);
export default router;