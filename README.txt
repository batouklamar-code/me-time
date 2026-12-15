me time - Web Development course project (Umm Al-Qura University)
=================================================================
A website that turns a gap between lectures into a short plan. The user enters free time,
budget, city and mood, and the site suggests places that fit all four.

HOW TO RUN (XAMPP)
1. Copy this folder (me-time) into the htdocs folder of XAMPP.
2. Start Apache and MySQL in the XAMPP control panel.
3. In phpMyAdmin choose Import and select database/me_time.sql.
4. Open http://localhost/me-time/index.html
The connection in php/config.php uses the XAMPP defaults: host localhost, user root, empty password.

PAGES
index.html            Home
plan.html             Plan Your Break (form: time, budget, city, mood)
recommendations.html  Places that fit the answers, with "Add to Plan"
my-plan.html          Chosen activities with totals; save the plan
saved-plans.html      Saved plans; delete a plan

FOLDERS
css/        style.css, the only style sheet
js/         plan.js, recommendations.js, my-plan.js, saved-plans.js
php/        config.php, get_places.php, save_plan.php, get_plans.php, delete_plan.php
database/   me_time.sql (two tables and 25 illustrative activities)
images/     Home illustration and seven category illustrations

SHARED NAMES
Address after the form:  recommendations.html?time=120&budget=50&city=jeddah&mood=calm
  time    whole number 15 to 480        budget  whole number 0 to 1000
  city    makkah or jeddah              mood    calm, study, fun or food
sessionStorage keys:  selectedPlan (the places the user added), planPreferences ("time|budget|city|mood")

NOTES
- The 25 activities are illustrative (estimated time and cost), not verified venues or prices.
- No user accounts: saved plans are shared by everyone who uses the same database.
