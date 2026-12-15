-- me time database. The 25 activities are illustrative (estimated time and cost), not verified venues or prices.
-- Import in phpMyAdmin. Importing again refreshes the places and keeps the saved plans.
CREATE DATABASE IF NOT EXISTS me_time CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE me_time;
CREATE TABLE IF NOT EXISTS places (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(150) NOT NULL, type VARCHAR(50) NOT NULL, city VARCHAR(20) NOT NULL, district VARCHAR(100) NOT NULL, cost DECIMAL(8,2) NOT NULL, duration INT NOT NULL, mood VARCHAR(20) NOT NULL, description VARCHAR(255) NOT NULL, image VARCHAR(100) NOT NULL);
CREATE TABLE IF NOT EXISTS plans_saved (id INT AUTO_INCREMENT PRIMARY KEY, plan_name VARCHAR(150) NOT NULL, total_time INT NOT NULL, total_cost DECIMAL(8,2) NOT NULL, place_ids TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
REPLACE INTO places (id,name,type,city,district,cost,duration,mood,description,image) VALUES
(1,'Coffee break - Makkah','Cafe','makkah','City centre',20,30,'calm','A quick hot drink and a rest before the next lecture.','cafe.png'),
(2,'Quiet reading - Makkah','Library','makkah','City centre',0,45,'study','A quiet corner to read a few pages without noise.','library.png'),
(3,'Study session - Makkah','Library','makkah','City centre',0,90,'study','A long, silent block to review notes or finish an assignment.','library.png'),
(4,'Lunch break - Makkah','Restaurant','makkah','City centre',35,45,'food','A sit-down meal that fits inside a normal lecture gap.','restaurant.png'),
(5,'Quick snack - Makkah','Cafe','makkah','City centre',15,20,'food','A fast bite when you only have a few minutes.','cafe.png'),
(6,'Mall walk - Makkah','Mall','makkah','City centre',0,60,'fun','An easy indoor walk and window-shopping, away from the heat.','mall.png'),
(7,'Cinema visit - Makkah','Cinema','makkah','City centre',55,120,'fun','A full film for a longer gap; check the start time first.','cinema.png'),
(8,'Outdoor walk - Makkah','Park','makkah','City centre',0,30,'calm','A short walk in the fresh air to clear your head.','park.png'),
(9,'Dessert break - Makkah','Cafe','makkah','City centre',25,30,'food','A sweet treat to lift your mood after a long class.','cafe.png'),
(10,'Book browsing - Makkah','Bookshop','makkah','City centre',0,30,'study','Browse the shelves for course books or something for fun.','bookshop.png'),
(11,'Window shopping - Makkah','Mall','makkah','City centre',0,45,'fun','A relaxed look around the shops with nothing to buy.','mall.png'),
(12,'Tea break - Makkah','Cafe','makkah','City centre',12,20,'calm','A cup of tea and a few quiet minutes.','cafe.png'),
(13,'Coffee break - Jeddah','Cafe','jeddah','City centre',20,30,'calm','A quick hot drink and a rest before the next lecture.','cafe.png'),
(14,'Quiet reading - Jeddah','Library','jeddah','City centre',0,45,'study','A quiet corner to read a few pages without noise.','library.png'),
(15,'Study session - Jeddah','Library','jeddah','City centre',0,90,'study','A long, silent block to review notes or finish an assignment.','library.png'),
(16,'Lunch break - Jeddah','Restaurant','jeddah','City centre',35,45,'food','A sit-down meal that fits inside a normal lecture gap.','restaurant.png'),
(17,'Quick snack - Jeddah','Cafe','jeddah','City centre',15,20,'food','A fast bite when you only have a few minutes.','cafe.png'),
(18,'Mall walk - Jeddah','Mall','jeddah','City centre',0,60,'fun','An easy indoor walk and window-shopping, away from the heat.','mall.png'),
(19,'Cinema visit - Jeddah','Cinema','jeddah','City centre',55,120,'fun','A full film for a longer gap; check the start time first.','cinema.png'),
(20,'Outdoor walk - Jeddah','Park','jeddah','City centre',0,30,'calm','A short walk in the fresh air to clear your head.','park.png'),
(21,'Dessert break - Jeddah','Cafe','jeddah','City centre',25,30,'food','A sweet treat to lift your mood after a long class.','cafe.png'),
(22,'Book browsing - Jeddah','Bookshop','jeddah','City centre',0,30,'study','Browse the shelves for course books or something for fun.','bookshop.png'),
(23,'Window shopping - Jeddah','Mall','jeddah','City centre',0,45,'fun','A relaxed look around the shops with nothing to buy.','mall.png'),
(24,'Tea break - Jeddah','Cafe','jeddah','City centre',12,20,'calm','A cup of tea and a few quiet minutes.','cafe.png'),
(25,'Seaside walk','Park','jeddah','Corniche',0,60,'calm','A calm walk along the Corniche in the sea breeze.','park.png');
