/* plan.js - by Lamar Batouk
   Checks the "Plan Your Break" form before it is sent.
   The form in plan.html calls validateForm() with onsubmit.
   If the function returns false the form is NOT sent.
   Time and budget must be whole numbers, because the next page
   (recommendations.js) only accepts whole numbers. */

function validateForm() {
  var message = "";   // the error text, empty if everything is correct

  // read what the user typed or chose (spaces at both ends are ignored)
  var time = document.forms[0].time.value.trim();
  var budget = document.forms[0].budget.value.trim();
  var city = document.forms[0].city.value;
  var mood = document.forms[0].mood.value;   // value of the selected radio button

  // a whole number is only digits: 0 to 9 (no letters, dots, signs or e)
  var wholeNumber = /^[0-9]+$/;

  // 1) free time: a whole number from 15 to 480
  if (!wholeNumber.test(time) || Number(time) < 15 || Number(time) > 480) {
    message = message + "- Free time must be a whole number between 15 and 480 minutes.\n";
  }

  // 2) budget: a whole number from 0 to 1000
  if (!wholeNumber.test(budget) || Number(budget) > 1000) {
    message = message + "- Budget must be a whole number between 0 and 1000 SAR.\n";
  }

  // 3) city: the user must choose one
  if (city == "") {
    message = message + "- Please choose a city.\n";
  }

  // 4) mood: the user must choose one
  if (mood == "") {
    message = message + "- Please choose your mood.\n";
  }

  // show the errors (if any) and stop the form from being sent
  if (message != "") {
    alert("Please fix these problems:\n" + message);
    return false;
  }
  return true;
}
