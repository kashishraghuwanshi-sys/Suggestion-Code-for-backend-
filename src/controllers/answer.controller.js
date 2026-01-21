import { pool } from "../db.js";

export const saveAnswer = async (req, res) => {
  try {
    const { user_id, question_id, answer } = req.body;

    if (!user_id || !question_id || ![1, 2, 3, 4, 5].includes(answer)) {
      return res.status(400).json({
        error: "user_id, question_id and answer(1-5) required",
      });
    }

    const q = `
      INSERT INTO user_answers (user_id, question_id, answer)
      VALUES ($1, $2, $3)
      ON CONFLICT (user_id, question_id)
      DO UPDATE SET answer = EXCLUDED.answer
      RETURNING *;
    `;

    const r = await pool.query(q, [user_id, question_id, answer]);

    res.json({ ok: true, saved: r.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAnswersForUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    const q = `
      SELECT question_id, answer
      FROM user_answers
      WHERE user_id = $1
      ORDER BY question_id;
    `;

    const r = await pool.query(q, [userId]);

    res.json({ ok: true, answers: r.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
