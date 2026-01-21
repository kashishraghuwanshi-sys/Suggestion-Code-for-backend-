import pkg from "pg";
import dbConfig from "./config/db.config.js";

const { Pool } = pkg;

export const pool = new Pool({
user: dbConfig.user,
host: dbConfig.host,
database: dbConfig.database,
password: dbConfig.password,
port: dbConfig.port,
min: dbConfig.min,
max: dbConfig.max,
});
