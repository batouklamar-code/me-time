/* my-plan.js - by Layan (member 3)
   Shows the activities chosen in Recommendations (sessionStorage key: selectedPlan,
   an array of place objects), lets the user remove activities, and saves the plan
   with php/save_plan.php. */

// ---------- helpers ----------
// stops text from the database being read as HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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

// read the preferences saved by recommendations.js ("time|budget|city|mood")
function readPreferences() {
  var text = sessionStorage.getItem("planPreferences");
  if (!text) {
    return null;
  }
  var parts = text.split("|");
  return {
    time: Number(parts[0]),
    budget: Number(parts[1]),
    city: parts[2],
    mood: parts[3]
  };
}

var selectedPlan = readPlan();
var preferences = readPreferences();

// ---------- show the plan ----------
function showPlan() {
  var info = document.getElementById("plan-info");
  var content = document.getElementById("plan-content");

  if (selectedPlan.length == 0) {
    content.hidden = true;
    info.hidden = false;
    info.textContent = "Your plan is empty. Go to Explore and add some activities.";
    return;
  }

  var rows = "";
  var totalTime = 0;
  var totalCost = 0;

  for (var i = 0; i < selectedPlan.length; i++) {
    var duration = Number(selectedPlan[i].duration);
    var cost = Number(selectedPlan[i].cost);
    var start = totalTime;
    var end = totalTime + duration;

    rows += "<tr>";
    rows += "<td>" + (i + 1) + "</td>";
    rows += "<td>" + start + " - " + end + " min</td>";
    rows += "<td>" + escapeHtml(selectedPlan[i].name) + "</td>";
    rows += "<td><span class=\"badge\">" + escapeHtml(selectedPlan[i].type) + "</span></td>";
    rows += "<td>" + escapeHtml(selectedPlan[i].district) + "</td>";
    rows += "<td>" + cost + " SAR</td>";
    rows += "<td><button class=\"btn\" type=\"button\" onclick=\"removeActivity(" + i + ")\" " +
            "aria-label=\"Remove " + escapeHtml(selectedPlan[i].name) + "\">Remove</button></td>";
    rows += "</tr>";

    totalTime = end;
    totalCost += cost;
  }

  document.getElementById("plan-rows").innerHTML = rows;
  document.getElementById("total-time").textContent = totalTime + " minutes";
  document.getElementById("total-cost").textContent = totalCost + " SAR";

  // compare with what the user entered in Plan Your Break
  var text = "You chose " + selectedPlan.length + " activities.";
  if (preferences && preferences.time > 0) {
    text += " Time left: " + (preferences.time - totalTime) + " of " + preferences.time + " minutes.";
    text += " Budget left: " + (preferences.budget - totalCost) + " of " + preferences.budget + " SAR.";
  }
  info.hidden = false;
  info.textContent = text;
  content.hidden = false;
}

// ---------- remove one activity ----------
function removeActivity(index) {
  selectedPlan.splice(index, 1);
  sessionStorage.setItem("selectedPlan", JSON.stringify(selectedPlan));
  showPlan();
}

// ---------- save the plan ----------
// called by onsubmit in my-plan.html, always returns false so the page does not reload
function savePlan() {
  var name = document.getElementById("plan-name").value.trim();
  var message = document.getElementById("save-message");

  if (selectedPlan.length == 0) {
    message.hidden = false;
    message.textContent = "Add at least one activity before saving.";
    return false;
  }
  if (name == "") {
    message.hidden = false;
    message.textContent = "Please enter a name for your plan.";
    document.getElementById("plan-name").focus();
    return false;
  }

  var totalTime = 0;
  var totalCost = 0;
  var ids = [];
  for (var i = 0; i < selectedPlan.length; i++) {
    totalTime += Number(selectedPlan[i].duration);
    totalCost += Number(selectedPlan[i].cost);
    ids.push(Number(selectedPlan[i].id));
  }

  var data = "plan_name=" + encodeURIComponent(name) +
             "&total_time=" + totalTime +
             "&total_cost=" + totalCost +
             "&place_ids=" + encodeURIComponent(JSON.stringify(ids));

  var request = new XMLHttpRequest();
  request.open("POST", "php/save_plan.php", true);
  request.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

  request.onload = function() {
    message.hidden = false;
    try {
      var result = JSON.parse(request.responseText);
      if (request.status == 200 && result.success) {
        sessionStorage.removeItem("selectedPlan");
        window.location.href = "saved-plans.html";
        return;
      }
      message.textContent = result.message || "The plan could not be saved.";
    } catch (error) {
      message.textContent = "The plan could not be saved.";
    }
  };

  request.onerror = function() {
    message.hidden = false;
    message.textContent = "Connection error. Please try again.";
  };

  request.send(data);
  return false;
}

showPlan();
