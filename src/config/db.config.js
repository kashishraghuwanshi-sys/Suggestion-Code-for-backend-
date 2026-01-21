import dotenv from "dotenv";
dotenv.config();

export default {
user: process.env.DB_USER,
host: process.env.DB_HOST,
database: process.env.DB_DATABASE,
password: process.env.DB_PASSWORD,
port: Number(process.env.DB_PORT || 5432),
min: Number(process.env.POOL_MIN || 0),
max: Number(process.env.POOL_MAX || 10),
};
