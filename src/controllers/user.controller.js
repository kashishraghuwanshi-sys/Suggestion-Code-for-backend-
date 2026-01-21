import { pool } from '../db.js';

export const createUser = async (req, res) => {
try {
const payload = req.body;
const {
first_name, last_name, email, phone, gender, age, dob,
marital_status, country, state, city, pincode, address,
profession, company, experience, education, headline, about,
skills, interests, preferences
} = payload;

const q = `INSERT INTO users
  (first_name,last_name,email,phone,gender,age,dob,marital_status,country,state,city,pincode,address,profession,company,experience,education,headline,about,skills,interests,preferences)
  VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22)
  RETURNING *`;

const values = [
  first_name, last_name, email, phone, gender, age, dob,
  marital_status, country, state, city, pincode, address,
  profession, company, experience, education, headline, about,
  skills, interests, preferences ? JSON.stringify(preferences) : null
];

const result = await pool.query(q, values);
res.json({ ok: true, user: result.rows[0] });

} catch (err) {
console.error(err);
res.status(500).json({ error: err.message });
}
};

export const getUserById = async (req, res) => {
try {
const id = req.params.id;
const result = await pool.query('SELECT * FROM users WHERE id=$1', [id]);
if (!result.rows.length) return res.status(404).json({ error: 'User not found' });
res.json({ ok: true, user: result.rows[0] });
} catch (err) {
res.status(500).json({ error: err.message });
}
};

export const listUsers = async (req, res) => {
try {
const q = await pool.query('SELECT id, first_name, last_name, email, city, profession FROM users ORDER BY id DESC LIMIT 100');
res.json({ ok: true, users: q.rows });
} catch (err) {
res.status(500).json({ error: err.message });
}
};