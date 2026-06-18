<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/db.php';

$input = json_decode(file_get_contents('php://input'), true);
$code  = trim($input['code'] ?? '');
$prog  = $input['progress'] ?? null;

if ($code === '' || $prog === null) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields.']);
    exit;
}

try {
    $db        = getDB();
    // JavaScript sends ISO 8601 (e.g. "2026-06-18T16:52:31.433Z"); MySQL DATETIME needs "YYYY-MM-DD HH:MM:SS".
    $startDate = isset($prog['startDate'])
        ? date('Y-m-d H:i:s', strtotime($prog['startDate']))
        : null;

    // Ensure the row exists (load.php inserts it, but be defensive).
    $db->prepare('INSERT IGNORE INTO students (code) VALUES (?)')->execute([$code]);

    // COALESCE preserves the original start_date once set.
    $db->prepare(
        'UPDATE students
            SET progress   = ?,
                start_date = COALESCE(start_date, ?)
          WHERE code = ?'
    )->execute([json_encode($prog), $startDate, $code]);

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
