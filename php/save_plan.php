<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'config.php';
function fail($message) { echo json_encode(['success'=>false,'message'=>$message]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Use POST.');
$name = trim($_POST['plan_name'] ?? '');
$ids = json_decode($_POST['place_ids'] ?? '', true);
if ($name === '' || strlen($name)>150 || !is_array($ids) || !$ids || count($ids)>25) fail('Invalid plan.');
$seen=[]; $time=0; $cost=0;
$stmt=mysqli_prepare($conn,'SELECT duration,cost FROM places WHERE id=?');
foreach ($ids as $id) {
 if (!is_int($id) || $id<1 || isset($seen[$id])) fail('Invalid activity.');
 $seen[$id]=true;
 mysqli_stmt_bind_param($stmt,'i',$id); mysqli_stmt_execute($stmt);
 mysqli_stmt_bind_result($stmt,$duration,$price);
 if (!mysqli_stmt_fetch($stmt)) fail('Activity not found.');
 $time += $duration; $cost += $price; mysqli_stmt_free_result($stmt);
}
mysqli_stmt_close($stmt);
if ($time>480 || $cost>1000) fail('Plan exceeds limits.');
$encoded=json_encode($ids);
$stmt=mysqli_prepare($conn,'INSERT INTO plans_saved (plan_name,total_time,total_cost,place_ids) VALUES (?,?,?,?)');
mysqli_stmt_bind_param($stmt,'sids',$name,$time,$cost,$encoded);
echo json_encode(['success'=>mysqli_stmt_execute($stmt)]);
