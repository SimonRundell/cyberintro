<?php
$cfg = json_decode(file_get_contents(__DIR__ . '/.config.json'), true);

define('DB_HOST', $cfg['host']);
define('DB_NAME', $cfg['database']);
define('DB_USER', $cfg['username']);
define('DB_PASS', $cfg['password']);
