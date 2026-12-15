/* recommendations.js - by Hind (member 2)
   Reads the break preferences from the address, loads the places with
   php/get_places.php, shows only the places that fit all four conditions
   and lets the user add them to the plan (sessionStorage key: selectedPlan).
   The last preferences are kept in sessionStorage (key: planPreferences),
   so the Explore buttons keep working after the user leaves this page. */

// stops text from the database being read as HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// true only if the four values are allowed (same rules as plan.js)
function validPreferences(time, budget, city, mood) {
  return Number.isInteger(time) && time >= 15 && time <= 480 &&
         Number.isInteger(budget) && budget >= 0 && budget <= 1000 &&
         (city == "makkah" || city == "jeddah") &&
         (mood == "calm" || mood == "study" || mood == "fun" || mood == "food");
}

// read selectedPlan safely: always returns an array
function readPlan() {
  try {
    var data = JSON.parse(sessionStorage.getItem("selectedPlan"));
    if (Array.isArray(data)) {
      return data;
    }
  } catch (error) {
    // damaged data: start with an empty plan
  }
  return [];
}

// ---------- read the preferences ----------
var params = new URLSearchParams(window.location.search);
var time = Number(params.get("time"));
var budget = Number(params.get("budget"));
var city = params.get("city");
var mood = params.get("mood");
var places = [];
var selectedPlan = readPlan();

// When the page is opened without an address (the Explore buttons), use the
// last preferences. The plan is kept because the preferences do not change.
var redirecting = false;
if (window.location.search == "") {
  var saved = sessionStorage.getItem("planPreferences");
  if (saved) {
    var parts = saved.split("|");
    if (validPreferences(Number(parts[0]), Number(parts[1]), parts[2], parts[3])) {
      redirecting = true;
      window.location.replace("recommendations.html?time=" + parts[0] +
        "&budget=" + parts[1] + "&city=" + parts[2] + "&mood=" + parts[3]);
    }
  }
}

// ---------- show the places that fit ----------
function showPlaces() {
  var result = "";
  var count = 0;

  for (var i = 0; i < places.length; i++) {
    if (Number(places[i].duration) <= time &&
        Number(places[i].cost) <= budget &&
        places[i].city == city &&
        places[i].mood == mood) {

      result += '<div class="place-card">';
      if (places[i].image) {
        result += '<img src="images/' + escapeHtml(places[i].image) +
                  '" alt="' + escapeHtml(places[i].name) +
                  '" width="250" height="160">';
      }
      result += '<h3>' + escapeHtml(places[i].name) + '</h3>';
      result += '<p>' + escapeHtml(places[i].district) + '</p>';
      result += '<span class="badge">' + escapeHtml(places[i].type) + '</span> ';
      result += '<span class="badge">' + Number(places[i].cost) + ' SAR</span> ';
      result += '<span class="badge">' + Number(places[i].duration) + ' min</span>';
      result += '<p>' + escapeHtml(places[i].description) + '</p>';
      result += '<button class="btn" type="button" onclick="addToPlan(' + i + ')" ' +
                'aria-label="Add ' + escapeHtml(places[i].name) + ' to plan">Add to Plan</button>';
      result += '</div>';
      count++;
    }
  }

  if (count == 0) {
    result = '<p class="message">No matching places found. Try more time or a bigger budget.</p>';
  }
  document.getElementById("places").innerHTML = result;
}

// ---------- load the places from the database ----------
function loadPlaces() {
  var request = new XMLHttpRequest();
  request.open("GET", "php/get_places.php", true);

  request.onload = function() {
    if (request.status == 200) {
      try {
        places = JSON.parse(request.responseText);
        showPlaces();
      } catch (error) {
        document.getElementById("places").textContent = "Unable to read places data.";
      }
    } else {
      document.getElementById("places").textContent = "Unable to load places.";
    }
  };

  request.onerror = function() {
    document.getElementById("places").textContent = "Connection error.";
  };

  request.send();
}

// ---------- add an activity to the plan ----------
function addToPlan(index) {
  var place = places[index];
  var totalTime = 0;
  var totalCost = 0;

  for (var i = 0; i < selectedPlan.length; i++) {
    if (selectedPlan[i].id == place.id) {
      alert("This activity is already in your plan.");
      return;
    }
    totalTime += Number(selectedPlan[i].duration);
    totalCost += Number(selectedPlan[i].cost);
  }

  if (totalTime + Number(place.duration) > time) {
    alert("This activity exceeds your available time.");
    return;
  }
  if (totalCost + Number(place.cost) > budget) {
    alert("This activity exceeds your budget.");
    return;
  }

  selectedPlan.push(place);
  sessionStorage.setItem("selectedPlan", JSON.stringify(selectedPlan));
  updateSummary();
}

// ---------- plan summary ----------
function updateSummary() {
  var totalTime = 0;
  var totalCost = 0;

  for (var i = 0; i < selectedPlan.length; i++) {
    totalTime += Number(selectedPlan[i].duration);
    totalCost += Number(selectedPlan[i].cost);
  }

  document.getElementById("plan-summary").textContent =
    "Selected activities: " + selectedPlan.length +
    " | Total time: " + totalTime + " minutes" +
    " | Total cost: " + totalCost + " SAR";
}

// ---------- start ----------
if (validPreferences(time, budget, city, mood)) {

  document.getElementById("preferences").textContent =
    "Free time: " + time + " minutes | Budget: " + budget + " SAR | " +
    "City: " + city + " | Mood: " + mood;

  // new preferences mean a new plan, so the old selection is cleared
  var currentPreferences = time + "|" + budget + "|" + city + "|" + mood;
  if (currentPreferences != sessionStorage.getItem("planPreferences")) {
    sessionStorage.removeItem("selectedPlan");
    sessionStorage.setItem("planPreferences", currentPreferences);
    selectedPlan = [];
  }

  loadPlaces();

} else if (redirecting) {
  // the redirect above is on its way: nothing to show here
  document.getElementById("preferences").textContent = "Loading your break...";

} else {
  document.getElementById("preferences").textContent = "Please plan your break first.";
  document.getElementById("places").innerHTML =
    '<p>Tell us your free time, budget, city and mood on the ' +
    '<a href="plan.html">Plan Your Break</a> page to see activities.</p>';
}

updateSummary();
