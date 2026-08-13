-- Run this once against your MySQL database to create the schema.
-- Example: mysql -u root -p < config/schema.sql

CREATE DATABASE IF NOT EXISTS soumen_portfolio;
USE soumen_portfolio;

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
