<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
$creator = json_decode($data['creator'] ?? '{}', true);

// Validate creator's role
if (!isset($creator['user_type']) || !in_array($creator['user_type'], ['admin', 'cemetery_staff'])) {
    echo json_encode([
        'success' => false,
        'message' => 'Unauthorized access'
    ]);
    exit;
}

// Validate that cemetery staff can only create customer accounts
if ($creator['user_type'] === 'cemetery_staff' && $data['user_type'] !== 'customer') {
    echo json_encode([
        'success' => false,
        'message' => 'Cemetery staff can only create customer accounts'
    ]);
    exit;
}

// Required fields validation
$required_fields = ['username', 'password', 'user_type', 'full_name', 'email'];
foreach ($required_fields as $field) {
    if (!isset($data[$field]) || empty($data[$field])) {
        echo json_encode([
            'success' => false,
            'message' => "Missing required field: $field"
        ]);
        exit;
    }
}

$username = $conn->real_escape_string($data['username']);
$password = password_hash($data['password'], PASSWORD_DEFAULT);
$user_type = $conn->real_escape_string($data['user_type']);
$full_name = $conn->real_escape_string($data['full_name']);
$email = $conn->real_escape_string($data['email']);

// Check if username already exists
$check_username = $conn->query("SELECT id FROM users WHERE username = '$username'");
if ($check_username->num_rows > 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Username already exists'
    ]);
    exit;
}

// Check if email already exists
$check_email = $conn->query("SELECT id FROM users WHERE email = '$email'");
if ($check_email->num_rows > 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Email already exists'
    ]);
    exit;
}

$sql = "INSERT INTO users (username, password, user_type, full_name, email) 
        VALUES ('$username', '$password', '$user_type', '$full_name', '$email')";

if ($conn->query($sql) === TRUE) {
    echo json_encode([
        'success' => true,
        'message' => 'User created successfully'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Error creating user: ' . $conn->error
    ]);
}
?> 