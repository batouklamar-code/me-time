<?php

// Connection settings (XAMPP defaults)
$host = "localhost";
$username = "root";
$password = "";
$database = "me_time";

// Report database errors as exceptions and answer them as JSON,
// so the JavaScript pages can show a clear message instead of a PHP error page.
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

set_exception_handler(function ($error) {
    http_response_code(500);
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode(array("success" => false, "message" => "Server error. Please try again."));
});

$conn = mysqli_connect($host, $username, $password, $database);

mysqli_set_charset($conn, "utf8mb4" );

?>
