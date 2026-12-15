<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'config.php';
$names=[];
$result=mysqli_query($conn,'SELECT id,name FROM places');
while ($row=mysqli_fetch_assoc($result)) $names[$row['id']]=$row['name'];
$plans=[];
$result=mysqli_query($conn,'SELECT * FROM plans_saved ORDER BY id DESC');
while ($row=mysqli_fetch_assoc($result)) {
 $row['activities']=[];
 $ids=json_decode($row['place_ids'],true); if (!is_array($ids)) $ids=[];
 foreach ($ids as $id) $row['activities'][]=$names[$id] ?? 'Unavailable activity';
 unset($row['place_ids']); $plans[]=$row;
}
echo json_encode($plans);
