<?php
/**
 * check.php
 * Lightweight endpoint to test whether a student code is already registered
 * in the database. Does NOT create a record — read-only.
 *
 * GET /api/check.php?code=123456
 * Returns: { "exists": true|false }
 */
require_once __DIR__ . '/cors.php';
require_once __DIR__ . '/db.php';

$code = trim($_GET['code'] ?? '');

if (!preg_match('/^\d{6}$/', $code)) {
    echo json_encode(['exists' => false]);
    exit;
}

try {
    $db   = getDB();
    $stmt = $db->prepare('SELECT 1 FROM students WHERE code = ? LIMIT 1');
    $stmt->execute([$code]);
    echo json_encode(['exists' => (bool) $stmt->fetch()]);
} catch (Exception $e) {
    // On error, report the code as free so the student isn't blocked.
    echo json_encode(['exists' => false]);
}
