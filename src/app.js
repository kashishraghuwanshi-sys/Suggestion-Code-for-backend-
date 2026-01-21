import express from 'express';
import cors from 'cors';
import userRoutes from './routes/user.routes.js';
import questionRoutes from './routes/question.routes.js';
import answerRoutes from './routes/answer.routes.js';
import matchRoutes from './routes/match.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// mount routes
app.use('/api/users', userRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/answers', answerRoutes);
app.use('/api/match', matchRoutes);

// health
app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date() }));

export default app;