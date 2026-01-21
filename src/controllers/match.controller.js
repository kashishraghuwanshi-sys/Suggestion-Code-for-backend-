import { pool } from '../db.js';
import { calculateScoreForPair } from '../services/scoring.service.js';

export const getMatchesForUser = async (req, res) => {
try {
const userId = Number(req.params.userId);
// load current user
const userRes = await pool.query('SELECT * FROM users WHERE id=$1', [userId]);
if (!userRes.rows.length) return res.status(404).json({ error: 'User not found' });
const user = userRes.rows[0];

// load preferences from user.preferences if present
const pref = user.preferences || null;

// prefilter: exclude opt out and self
const othersRes = await pool.query('SELECT * FROM users WHERE id <> $1 AND opt_out_suggestions = false', [userId]);
const others = othersRes.rows;

// load all answers for current user once
const userAnswersRes = await pool.query('SELECT question_id, answer FROM user_answers WHERE user_id=$1', [userId]);
const userAnswersMap = new Map(userAnswersRes.rows.map(r => [r.question_id, r.answer]));

const matches = [];

for (let other of others) {
  // optional preference filter: if user has strict preferredGenders, skip if not match
  if (pref && pref.preferredGenders && Array.isArray(pref.preferredGenders) && pref.preferredGenders.length) {
    if (!pref.preferredGenders.includes(other.gender)) {
      // skip candidate if strict preference - you can remove this to be softer
      continue;
    }
  }
  // calculate score (calls service)
  const pairScore = await calculateScoreForPair(user, userAnswersMap, other, pool);
  matches.push({ user: { id: other.id, first_name: other.first_name, last_name: other.last_name, city: other.city, profession: other.profession }, score: pairScore });
}

// sort desc by score
matches.sort((a,b) => b.score - a.score);
// return top 20 by default
res.json({ ok: true, matches: matches.slice(0, 20) });

} catch (err) {
console.error(err);
res.status(500).json({ error: err.message });
}
};