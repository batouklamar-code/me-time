<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'config.php';
$id=filter_var($_POST['id'] ?? '',FILTER_VALIDATE_INT,['options'=>['min_range'=>1]]);
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !$id) { echo json_encode(['success'=>false]); exit; }
$stmt=mysqli_prepare($conn,'DELETE FROM plans_saved WHERE id=?');
mysqli_stmt_bind_param($stmt,'i',$id);
$ok=mysqli_stmt_execute($stmt);
echo json_encode(['success'=>$ok && mysqli_stmt_affected_rows($stmt)>0]);
