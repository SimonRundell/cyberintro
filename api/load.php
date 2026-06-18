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
    $stmt = getDB()->prepare('SELECT progress FROM students WHERE code = ?');
    $stmt->execute([$code]);
    $row = $stmt->fetch();

    if (!$row) {
        http_response_code(404);
        echo json_encode(['error' => 'Code not recognised. Please check with your teacher.']);
        exit;
    }

    $progress = $row['progress'] !== null ? json_decode($row['progress'], true) : null;
    echo json_encode(['progress' => $progress]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error — please try again.']);
}
