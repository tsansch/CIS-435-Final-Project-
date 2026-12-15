<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Only GET is allowed.']);
    exit;
}

// Use the same Supabase URL and key as the frontend
$config = parse_ini_file(__DIR__ . '/../frontend/.env');
if ($config === false) {
    http_response_code(500);
    echo json_encode(['error' => 'Could not read frontend/.env']);
    exit;
}

$supabaseUrl = $config['VITE_SUPABASE_URL'];
$supabaseKey = $config['VITE_SUPABASE_ANON_KEY'];

$columns = 'id,title,content,created_at,user_id,'
    . 'profiles!posts_user_id_fkey(username),comments(count),votes(user_id,value)';
$url = $supabaseUrl . '/rest/v1/posts?select=' . $columns . '&order=created_at.desc';

$request = curl_init($url);
curl_setopt($request, CURLOPT_RETURNTRANSFER, true);
curl_setopt($request, CURLOPT_SSL_OPTIONS, CURLSSLOPT_NATIVE_CA);
curl_setopt($request, CURLOPT_HTTPHEADER, [
    'apikey: ' . $supabaseKey,
    'Authorization: Bearer ' . $supabaseKey,
]);

$response = curl_exec($request);
$status = curl_getinfo($request, CURLINFO_HTTP_CODE);

if ($response === false) {
    http_response_code(502);
    echo json_encode(['error' => 'Could not reach the database: ' . curl_error($request)]);
    exit;
}

if ($status !== 200) {
    http_response_code(502);
    echo json_encode(['error' => 'Database returned status ' . $status]);
    exit;
}

echo $response;
