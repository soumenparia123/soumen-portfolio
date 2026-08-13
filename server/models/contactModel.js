import { pool } from "../config/db.js";

export async function insertContactMessage({ name, email, subject, message }) {
  const [result] = await pool.execute(
    `INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)`,
    [name, email, subject, message]
  );
  return result.insertId;
}
