<?php
header('Content-Type: application/json');

// Database connection settings
$host = "localhost";
$db = "healthaccess";
$user = "root";          // change to your MySQL username
$pass = "";              // change to your MySQL password

// Connect to MySQL
$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

// Helper: Send email
function send_email($to, $subject, $message) {
    // Use mail() for demo; use PHPMailer for production
    return mail($to, $subject, $message);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Required fields
    $required = ['first_name', 'last_name', 'birthday', 'disability', 'address', 'contact', 'email', 'password'];
    foreach ($required as $field) {
        if (empty($_POST[$field])) {
            echo json_encode(['success' => false, 'message' => 'Please fill all required fields.']);
            exit;
        }
    }
    if ($_POST['password'] !== $_POST['confirm_password']) {
        echo json_encode(['success' => false, 'message' => 'Passwords do not match.']);
        exit;
    }

    // Check for existing email
    $email = $_POST['email'];
    $stmt = $conn->prepare("SELECT id FROM users WHERE email=?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->store_result();
    if ($stmt->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Email already registered.']);
        $stmt->close();
        $conn->close();
        exit;
    }
    $stmt->close();

    // Prepare data
    $first_name = $_POST['first_name'];
    $last_name = $_POST['last_name'];
    $middle_initial = isset($_POST['middle_initial']) ? $_POST['middle_initial'] : null;
    $birthday = $_POST['birthday'];
    $disability = $_POST['disability'];
    $address = $_POST['address'];
    $contact = $_POST['contact'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT); // Hash password

    // Insert into database
    $stmt = $conn->prepare(
        "INSERT INTO users 
        (first_name, last_name, middle_initial, birthday, disability, address, contact, email, password_hash) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->bind_param("sssssssss", $first_name, $last_name, $middle_initial, $birthday, $disability, $address, $contact, $email, $password);
    $success = $stmt->execute();

    if ($success) {
        // Send confirmation email
        $subject = "Registration Successful";
        $msg = "Your HealthAccess account has been created successfully!";
        send_email($email, $subject, $msg);

        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Registration failed.']);
    }
    $stmt->close();
    $conn->close();
}
?>