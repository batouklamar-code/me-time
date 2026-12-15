<?php

header("Content-Type: application/json; charset=utf-8");

require_once "config.php";

$sql = "SELECT * FROM places";
$result = mysqli_query($conn, $sql);

$places = array();

while ($row = mysqli_fetch_assoc($result)) {
    $places[] = $row;
}

echo json_encode($places);

mysqli_close($conn);

?>