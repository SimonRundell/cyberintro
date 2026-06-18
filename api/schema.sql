-- Run this once to set up the database.
-- In Laragon: open HeidiSQL or phpMyAdmin and execute this file.

CREATE DATABASE IF NOT EXISTS cyberintro
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE cyberintro;

CREATE TABLE IF NOT EXISTS students (
    code        VARCHAR(40)  NOT NULL PRIMARY KEY,
    full_name   VARCHAR(100) NULL,
    start_date  DATETIME     NULL,
    progress    JSON         NULL,
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Add student codes here before giving them to the class.
-- Example:
-- INSERT INTO students (code) VALUES
--     ('TIGER-01'), ('TIGER-02'), ('TIGER-03'),
--     ('LION-01'),  ('LION-02'),  ('LION-03');
