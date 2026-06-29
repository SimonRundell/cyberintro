<?php
/**
 * CORS and content-type header handler.
 *
 * Include at the very top of every API endpoint, before any output.
 * Allows requests from localhost on any port (Vite dev server etc.)
 * and terminates OPTIONS preflight requests immediately.
 *
 * @package CybersecurityEssentials
 */

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

// Allow any localhost origin regardless of port.
if (preg_match('#^https?://localhost(:\d+)?$#', $origin)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    header('Access-Control-Allow-Origin: *');
}

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Credentials: false');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
