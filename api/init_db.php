<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config.php';

// Create users table
$sql = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    user_type ENUM('admin', 'cemetery_staff', 'cashier', 'customer') NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === FALSE) {
    die("Error creating users table: " . $conn->error);
}

// Create default admin account if it doesn't exist
$default_admin_password = password_hash('admin123', PASSWORD_DEFAULT);
$check_admin = $conn->query("SELECT id FROM users WHERE username = 'admin'");

if ($check_admin->num_rows == 0) {
    $sql = "INSERT INTO users (username, password, user_type, full_name, email) 
            VALUES ('admin', '$default_admin_password', 'admin', 'System Administrator', 'admin@divinelife.com')";
    if ($conn->query($sql) === TRUE) {
        echo "Default admin account created successfully<br>";
    } else {
        echo "Error creating admin account: " . $conn->error . "<br>";
    }
}

// Create default cemetery staff account if it doesn't exist
$default_staff_password = password_hash('staff123', PASSWORD_DEFAULT);
$check_staff = $conn->query("SELECT id FROM users WHERE username = 'staff'");

if ($check_staff->num_rows == 0) {
    $sql = "INSERT INTO users (username, password, user_type, full_name, email) 
            VALUES ('staff', '$default_staff_password', 'cemetery_staff', 'Cemetery Staff', 'staff@divinelife.com')";
    if ($conn->query($sql) === TRUE) {
        echo "Default cemetery staff account created successfully<br>";
    } else {
        echo "Error creating cemetery staff account: " . $conn->error . "<br>";
    }
}

echo "Database initialization completed successfully!<br>";
echo "You can now log in with:<br>";
echo "Admin - username: admin, password: admin123<br>";
echo "Staff - username: staff, password: staff123<br>";
?> 