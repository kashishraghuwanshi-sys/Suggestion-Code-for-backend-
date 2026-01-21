import { pool } from '../db.js';

// helper to parse comma lists
const splitList = (s) => (s ? s.split(',').map(x => x.trim()).filter(x=>x.length) : []);

export async function calculateScoreForPair(currentUser, currentAnswersMap, candidateUser, poolInstance) {
// PROFILE SCORE (roughly up to 100)
let profileScore = 0;

// city
if (currentUser.city && candidateUser.city && currentUser.city.toLowerCase() === candidateUser.city.toLowerCase()) profileScore += 20;
// profession
if (currentUser.profession && candidateUser.profession && currentUser.profession.toLowerCase() === candidateUser.profession.toLowerCase()) profileScore += 15;
// skills
const curSkills = splitList(currentUser.skills);
const candSkills = splitList(candidateUser.skills);
const sharedSkills = curSkills.filter(s => candSkills.includes(s));
profileScore += Math.min(sharedSkills.length * 5, 15);
// interests
const curInts = splitList(currentUser.interests);
const candInts = splitList(candidateUser.interests);
const sharedInts = curInts.filter(i => candInts.includes(i));
profileScore += Math.min(sharedInts.length * 5, 15);
// age preference (if current user has preferences)
try {
const prefs = currentUser.preferences ? JSON.parse(currentUser.preferences) : null;
if (prefs && prefs.ageRange && Array.isArray(prefs.ageRange) && prefs.ageRange.length === 2) {
const [min, max] = prefs.ageRange;
if (candidateUser.age && candidateUser.age >= min && candidateUser.age <= max) profileScore += 15;
} else {
// if no preference, give small score for close ages
if (currentUser.age && candidateUser.age && Math.abs(currentUser.age - candidateUser.age) <= 3) profileScore += 10;
}
} catch (e) {
// ignore parse errors
if (currentUser.age && candidateUser.age && Math.abs(currentUser.age - candidateUser.age) <= 3) profileScore += 10;
}

// recent activity bonus
if (candidateUser.last_active && (Date.now() - new Date(candidateUser.last_active)) < 7243600*1000) profileScore += 5;

// cap profileScore to 100
if (profileScore > 100) profileScore = 100;

// QUESTIONS SCORE
// fetch candidate answers (we'll query all answers of candidate)
const ansRes = await poolInstance.query('SELECT question_id, answer FROM user_answers WHERE user_id=$1', [candidateUser.id]);
const candidateAnswersMap = new Map(ansRes.rows.map(r => [r.question_id, r.answer]));
let qSame = 0;
for (let [qid, ans] of currentAnswersMap.entries()) {
const cAns = candidateAnswersMap.get(qid);
if (cAns && cAns === ans) qSame++;
}
// number of questions used — we normalize later by reading total questions count
const qCountRes = await poolInstance.query('SELECT COUNT(*) FROM questions');
const totalQuestions = Number(qCountRes.rows[0].count) || 0;
const questionScore = totalQuestions ? qSame : 0;

// Normalize both to 0..1
const profileNorm = profileScore / 100.0;
const questionNorm = totalQuestions ? (questionScore / totalQuestions) : 0;

// Combine with weights: 0.6 profile, 0.4 questions (tunable)
const finalNormalized = (0.6 * profileNorm) + (0.4 * questionNorm);

// Scale to 0..100 for readability
const finalScore = Math.round(finalNormalized * 100);

return finalScore;
}