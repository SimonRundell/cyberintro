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
    $db   = getDB();
    $check = $db->prepare('SELECT code FROM students WHERE code = ?');
    $check->execute([$code]);
    if (!$check->fetch()) {
        http_response_code(404);
        echo json_encode(['error' => 'Invalid student code.']);
        exit;
    }

    // Surface full_name and start_date as proper columns for teacher queries.
    $fullName  = isset($prog['fullName'])  ? (string) $prog['fullName']  : null;
    $startDate = isset($prog['startDate']) ? (string) $prog['startDate'] : null;

    $stmt = $db->prepare(
        'UPDATE students
            SET progress = ?, full_name = ?, start_date = ?
          WHERE code = ?'
    );
    $stmt->execute([json_encode($prog), $fullName, $startDate, $code]);

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error — please try again.']);
}
