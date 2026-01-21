import { pool } from '../db.js';
export const addQuestion = async (req, res) => {
try {
const { question_text, options } = req.body;
if (!question_text || !Array.isArray(options) || options.length !== 5) {
return res.status(400).json({ error: 'Provide question_text and options array(5)' });
}
const q = 'INSERT INTO questions (question_text, options) VALUES ($1, $2) RETURNING *';
const r = await pool.query(q, [question_text, options]);
res.json({ ok: true, question: r.rows[0] });
} catch (err) {
res.status(500).json({ error: err.message });
}
};
export const getAllQuestions = async (req, res) => {
try {
const q = await pool.query('SELECT id, question_text, options FROM questions ORDER BY id');
res.json({ ok: true, questions: q.rows });
} catch (err) {
res.status(500).json({ error: err.message });
}
};