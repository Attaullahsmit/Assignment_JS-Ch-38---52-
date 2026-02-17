
// ***************************Assignment_JS (Ch-38 - 42) 
//                      FUNCTIONS, SWITCH STATEMENTS, WHILE… DO WHILE LOOPS
//                      ===================================================

                                // Answer Number 1
                                // ===============

// function power(a,b){
//   return Math.pow(a,b);
// }
// var a = +prompt('Enter a Number');
// var b = +prompt('Enter a power');
// var result;
// result = power(a,b);
// document.getElementById('res').innerHTML = `The Result of a number ${a} raising power ${b} is ${result}`;

                                // Answer Number 2
// function isLeapYear(year) {

//   if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//     return true;
//   } else {
//     return false;
//   }

// }

// var year = +prompt("Enter a year:");

// var result = isLeapYear(year);

// if (result) {
//   document.writeln(year + " is a Leap Year.");
// } else {
//   document.writeln(year + " is NOT a Leap Year.");
// }


                                // Answer Number 3
  function triangleArea(a, b, c) {

  var S = (a + b + c) / 2;

  var area = Math.sqrt(S * (S - a) * (S - b) * (S - c));

  return area;
}

  var a = +prompt("Enter side a:");
  var b = +prompt("Enter side b:");
  var c = +prompt("Enter side c:");

  var result = triangleArea(a, b, c);

  document.writeln("Area of the triangle is: " + result);

                                // Answer Number 4
function average(m1, m2, m3) {
  return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3) {
  var totalMarks = 300;
  var obtained = m1 + m2 + m3;
  return (obtained / totalMarks) * 100;
}

function mainFunction() {

  var m1 = +prompt("Enter marks of Subject 1:");
  var m2 = +prompt("Enter marks of Subject 2:");
  var m3 = +prompt("Enter marks of Subject 3:");

  var avg = average(m1, m2, m3);
  var per = percentage(m1, m2, m3);

  document.writeln("Average Marks: " + avg + "<br>");
  document.writeln("Percentage: " + per + "%");

}

mainFunction();


                                // Answer Number 5

function myIndexOf(str, char) {

  for (var i = 0; i < str.length; i++) {

    if (str[i] === char) {
      return i;
    }

  }

  return -1;
}

var word = prompt("Enter a word:");
var character = prompt("Enter a single character to find:");

var result = myIndexOf(word, character);

if (result !== -1) {
  document.writeln("Character found at index: " + result);
} else {
  document.writeln("Character not found.");
}

                                // Answer Number 6
function removeVowels(sentence) {

  var result = "";

  for (var i = 0; i < sentence.length; i++) {

    var ch = sentence[i];

    if (
      ch !== 'a' && ch !== 'e' && ch !== 'i' && ch !== 'o' && ch !== 'u' &&
      ch !== 'A' && ch !== 'E' && ch !== 'I' && ch !== 'O' && ch !== 'U'
    ) {
      result += ch;
    }

  }

  return result;
}

var input = prompt("Enter a sentence (max 25 characters):");

var output = removeVowels(input);

document.writeln("After removing vowels: " + output);

                                // Answer Number 7
function countDoubleVowels(text) {

  var count = 0;

  for (var i = 0; i < text.length - 1; i++) {

    var pair = text[i].toLowerCase() + text[i + 1].toLowerCase();

    switch (pair) {

      case "aa":
      case "ae":
      case "ai":
      case "ao":
      case "au":

      case "ea":
      case "ee":
      case "ei":
      case "eo":
      case "eu":

      case "ia":
      case "ie":
      case "ii":
      case "io":
      case "iu":

      case "oa":
      case "oe":
      case "oi":
      case "oo":
      case "ou":

      case "ua":
      case "ue":
      case "ui":
      case "uo":
      case "uu":

        count++;
        break;
    }
  }

  return count;
}

var sentence = prompt("Enter a sentence:");

var result = countDoubleVowels(sentence);

document.writeln("Number of double vowels: " + result);

                                // Answer Number 8
// 1 km = 1000 meters
function toMeters(km) {
  return km * 1000;
}

// 1 km = 3280.84 feet
function toFeet(km) {
  return km * 3280.84;
}

// 1 km = 39370.1 inches
function toInches(km) {
  return km * 39370.1;
}

// 1 km = 100000 cm
function toCentimeters(km) {
  return km * 100000;
}

// Main function
function mainFunction() {
  var distanceKm = +prompt("Enter distance between two cities (in km):");

  var meters = toMeters(distanceKm);
  var feet = toFeet(distanceKm);
  var inches = toInches(distanceKm);
  var centimeters = toCentimeters(distanceKm);

  document.writeln(distanceKm + " km is equivalent to:<br>");
  document.writeln(meters + " meters<br>");
  document.writeln(feet.toFixed(2) + " feet<br>");
  document.writeln(inches.toFixed(2) + " inches<br>");
  document.writeln(centimeters + " centimeters<br>");
}

// Call main function
mainFunction();

                                // Answer Number 9
function calculateOvertime(hoursWorked) {
  var overtimeRate = 12;
  var overtimeHours = 0;
  var overtimePay = 0;

  // Only count hours above 40
  if (hoursWorked > 40) {
    overtimeHours = hoursWorked - 40;
    overtimePay = overtimeHours * overtimeRate;
  }

  return overtimePay;
}

// Main function
function mainFunction() {
  var hours = +prompt("Enter total hours worked by employee:");

  // Convert to integer (ignore fractional hours)
  hours = Math.floor(hours);

  var pay = calculateOvertime(hours);

  document.writeln("Total hours worked: " + hours + "<br>");
  document.writeln("Overtime pay: Rs. " + pay);
}

// Call main function
mainFunction();

                                // Answer Number 10
// function calculateNotes(amount) {

//   var hundreds = Math.floor(amount / 100);
//   var remainder = amount % 100;

//   var fifties = Math.floor(remainder / 50);
//   remainder = remainder % 50;

//   var tens = Math.floor(remainder / 10);
//   remainder = remainder % 10;

//   document.writeln(`You will have ${hundreds} Hundred note(s), ${fifties} Fifty note(s), and ${tens} Ten note(s).`);

//   if(remainder !== 0){
//     document.writeln("<br>Remaining amount cannot be given in available denominations.");
//   }
// }

// Main function
// function mainFunction() {
//   var amount = +prompt("Enter the amount to withdraw (in Rs):");

//   if(amount < 10){
//     document.writeln("Amount too small to dispense with available denominations.");
//   } else {
//     calculateNotes(amount);
//   }
// }

// mainFunction();

// ******************************************THE END*****************************************************


// ***************************Assignment_JS (Ch-43 - 48) (EVENTS)*******************************
//                            ==========================

                                // Answer Number 1
    //   function showAlert() {
    //   alert("Hello! You clicked the link.");
    // }
                                // Answer Number 2

    function showMessage(msg) {
      alert(msg);
    }



                                // Answer Number 3
var students = [
    {name: "Aslam", class: 10},
    {name: "Mark", class: 9},
    {name: "Sara", class: 10},
    {name: "Ali", class: 8},
    {name: "Hina", class: 12},
    {name: "Zain", class: 11},
    {name: "Ayesha", class: 10},
    {name: "Bilal", class: 9},
    {name: "Sana", class: 11},
    {name: "Ahmed", class: 12}
    ];

  var tableBody = document.querySelector("#studentTable tbody");

  // Function to render table rows
  function renderTable() {
    tableBody.innerHTML = ""; // Clear table before rendering
    students.forEach((student, index) => {
      var row = document.createElement("tr");

      row.innerHTML = `
        <td>${index}</td>
        <td>${student.name}</td>
        <td>${student.class}</td>
        <td><button onclick="deleteRow(${index})">Delete</button></td>
      `;

      tableBody.appendChild(row);
    });
  }
  function deleteRow(index) {
    students.splice(index, 1);

    // Re-render the table
    renderTable();
  }

  // Initial render
  renderTable();
                                // Answer Number 4
var originalImage = "https://upload.wikimedia.org/wikipedia/commons/3/3e/IPhone_12_Pro.png";
  var hoverImage = "https://upload.wikimedia.org/wikipedia/commons/f/f5/Samsung_Galaxy_S21.png";

  // Function to change image on mouseover
  function changeImage() {
    document.getElementById("myImage").src = hoverImage;
  }
  function resetImage() {
    document.getElementById("myImage").src = originalImage;
  }
                                // Answer Number 5
var count = 0;
function updateCounter() {
    document.getElementById("counter").innerText = count;
  }
  function increase() {
    count++;
    updateCounter();
  }
  function decrease() {
    count--;
    updateCounter();
  }

  // ******************************************THE END*****************************************************


// ***************************Assignment_JS (Ch-49 - 52) (EVENTS)*******************************
//                            ==========================

                                // Answer Number 1
var form = document.getElementById("signupForm");
  var output = document.getElementById("output");

  // Listen to form submission
  form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload

    // Get form data
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var age = document.getElementById("age").value;

    // Display form data
    output.innerHTML = `
      <h3>Submitted Data:</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Password:</strong> ${password}</p>
      <p><strong>Age:</strong> ${age}</p>
    `;
    form.reset();
  });

                                // Answer Number 2
function toggleReadMore(button) {
    var moreText = button.previousElementSibling.querySelector(".more-text");

    if (moreText.style.display === "none" || moreText.style.display === "") {
      moreText.style.display = "inline"; // Show full text
      button.innerText = "Read less";
    } else {
      moreText.style.display = "none"; // Hide text
      button.innerText = "Read more";
    }
  }
                                // Answer Number 3
 var students = [];
  var editIndex = null; // Index of student being edited
  var tableBody = document.querySelector("#studentTable tbody");

  // Function to render table
  function renderTable() {
    tableBody.innerHTML = "";
    students.forEach((student, index) => {
      var row = document.createElement("tr");
      row.innerHTML = `
        <td>${index}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.class}</td>
        <td>
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }
   document.getElementById("addForm").addEventListener("submit", function(e) {
    e.preventDefault();
    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var cls = document.getElementById("class").value;

    students.push({name: name, age: age, class: cls});
    renderTable();
    this.reset(); // Clear form
  });

  // Delete student
  function deleteStudent(index) {
    students.splice(index, 1);
    renderTable();
  }

  // Edit student
  function editStudent(index) {
    editIndex = index;
    document.getElementById("editForm").style.display = "block";
    document.getElementById("editName").value = students[index].name;
    document.getElementById("editAge").value = students[index].age;
    document.getElementById("editClass").value = students[index].class;
  }
  function saveEdit() {
    var name = document.getElementById("editName").value;
    var age = document.getElementById("editAge").value;
    var cls = document.getElementById("editClass").value;

    students[editIndex] = {name: name, age: age, class: cls};
    editIndex = null;
    document.getElementById("editForm").style.display = "none";
    renderTable();
  }


  function cancelEdit() {
    editIndex = null;
    document.getElementById("editForm").style.display = "none";
  }
                               
// ******************************************THE END*****************************************************                         

