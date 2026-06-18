<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/db.php';

$code = trim($_GET['code'] ?? '');
if ($code === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Student code is required.']);
    exit;
}

try {
    $db = getDB();

    // Auto-register the code if this is the first time it has been used.
    $db->prepare('INSERT IGNORE INTO students (code) VALUES (?)')->execute([$code]);

    $stmt = $db->prepare('SELECT progress, updated_at FROM students WHERE code = ?');
    $stmt->execute([$code]);
    $row = $stmt->fetch();

    $progress    = ($row && $row['progress'] !== null) ? json_decode($row['progress'], true) : null;
    $lastAccessed = $row['updated_at'] ?? null;
    echo json_encode(['progress' => $progress, 'lastAccessed' => $lastAccessed]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error — please try again.']);
}
