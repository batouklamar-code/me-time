# me time

A website that turns a gap between lectures into a short plan. The user enters how much free time they have, a budget, a city (Makkah or Jeddah) and a mood (calm, study, fun or food), and the site suggests places that fit all four. They can add places to a plan, see the total time and cost, save the plan and delete it later.

Team project for the **Web Development** course, Computer Science, Umm Al-Qura University (Fall 2026).

![Home page illustration](images/hero.png)

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Home |
| `plan.html` | Plan Your Break: form for time, budget, city and mood, checked with JavaScript |
| `recommendations.html` | Places that fit the answers, each with "Add to Plan" |
| `my-plan.html` | The chosen activities with total time and cost; save the plan |
| `saved-plans.html` | Saved plans, with delete |

## Built with

HTML, CSS, JavaScript, PHP and MySQL (prepared statements), run locally with XAMPP.

## How to run

1. Copy the `me-time` folder into XAMPP's `htdocs` folder.
2. Start Apache and MySQL in the XAMPP control panel.
3. In phpMyAdmin choose **Import** and select `database/me_time.sql`.
4. Open http://localhost/me-time/index.html

`php/config.php` uses the XAMPP defaults (host `localhost`, user `root`, empty password).

## Team

| Member | Part |
| --- | --- |
| Lamar Batouk | Shared design (`css/style.css`: colours, fonts, layout), Home page, Plan Your Break form and its validation (`plan.html`, `js/plan.js`) |
| Hind | Recommendations page (`recommendations.html`, `js/recommendations.js`) |
| Layan | My Plan and Saved Plans pages (`my-plan.html`, `saved-plans.html`, `js/my-plan.js`, `js/saved-plans.js`) |
| Member 4 | To confirm |

## Notes

- The 25 activities in the database are illustrative (estimated time and cost), not verified venues or prices.
- There are no user accounts, so saved plans are shared by everyone using the same database.
