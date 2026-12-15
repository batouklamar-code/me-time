/* saved-plans.js - by Layan (member 3)
   Loads the saved plans from php/get_plans.php and lets the user delete one
   with php/delete_plan.php. */

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

var plans = [];

// activities can arrive as an array of names, an array of place objects, or one text
function activitiesText(plan) {
  var list = plan.activities;
  if (Array.isArray(list)) {
    var names = [];
    for (var i = 0; i < list.length; i++) {
      if (typeof list[i] == "object" && list[i] !== null) {
        names.push(list[i].name);
      } else {
        names.push(list[i]);
      }
    }
    return names.join(", ");
  }
  if (list) {
    return list;
  }
  return plan.activity_names || "";
}

function showPlans() {
  var info = document.getElementById("saved-info");
  var content = document.getElementById("saved-content");

  if (plans.length == 0) {
    content.hidden = true;
    info.hidden = false;
    info.textContent = "You have no saved plans yet.";
    return;
  }

  var rows = "";
  for (var i = 0; i < plans.length; i++) {
    rows += "<tr>";
    rows += "<td>" + escapeHtml(plans[i].plan_name) + "</td>";
    rows += "<td>" + escapeHtml(plans[i].created_at || "") + "</td>";
    rows += "<td>" + escapeHtml(activitiesText(plans[i])) + "</td>";
    rows += "<td>" + escapeHtml(plans[i].total_time) + " min</td>";
    rows += "<td>" + escapeHtml(plans[i].total_cost) + " SAR</td>";
    rows += "<td><button class=\"btn\" type=\"button\" onclick=\"deletePlan(" + Number(plans[i].id) + ")\" " +
            "aria-label=\"Delete " + escapeHtml(plans[i].plan_name) + "\">Delete</button></td>";
    rows += "</tr>";
  }

  document.getElementById("saved-rows").innerHTML = rows;
  info.hidden = true;
  content.hidden = false;
}

// ---------- load ----------
function loadPlans() {
  var info = document.getElementById("saved-info");
  var request = new XMLHttpRequest();
  request.open("GET", "php/get_plans.php", true);

  request.onload = function() {
    if (request.status == 200) {
      try {
        plans = JSON.parse(request.responseText);
        showPlans();
      } catch (error) {
        info.textContent = "Unable to read the saved plans.";
      }
    } else {
      info.textContent = "Unable to load the saved plans.";
    }
  };

  request.onerror = function() {
    info.textContent = "Connection error. Please try again.";
  };

  request.send();
}

// ---------- delete ----------
function deletePlan(id) {
  if (!confirm("Delete this plan?")) {
    return;
  }

  var request = new XMLHttpRequest();
  request.open("POST", "php/delete_plan.php", true);
  request.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

  request.onload = function() {
    try {
      var result = JSON.parse(request.responseText);
      if (request.status == 200 && result.success) {
        loadPlans();
        return;
      }
    } catch (error) {
      // fall through to the message below
    }
    alert("The plan could not be deleted.");
  };

  request.onerror = function() {
    alert("Connection error. Please try again.");
  };

  request.send("id=" + id);
}

loadPlans();
