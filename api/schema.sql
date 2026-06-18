-- Run this once to set up the database.
-- In Laragon: open HeidiSQL or phpMyAdmin and execute this file.

CREATE DATABASE IF NOT EXISTS cyberintro
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE cyberintro;

CREATE TABLE IF NOT EXISTS students (
    code        VARCHAR(40)  NOT NULL PRIMARY KEY,
    start_date  DATETIME     NULL,
    progress    JSON         NULL,
    created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- If upgrading an existing database that has a full_name column, run this once:
-- ALTER TABLE students DROP COLUMN IF EXISTS full_name;

-- Student codes are created automatically the first time a student enters one.
-- No pre-seeding required.
