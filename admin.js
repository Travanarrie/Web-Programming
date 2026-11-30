/*
   Hampton School Portal - Administrator Dashboard (admin.html)
  CIT2011 Web Programming Group Project
  Group Members:
    Jaheim Hall   ID: 2101766
    Jaya Beckford ID: 2301522
    Dante Morris  ID: 2407185
    Kevaughn West ID: 1807925
  Lab Day & Time: Monday 6-9
  School: Hampton School, Malvern, St. Elizabeth, Jamaica
*/
// storage keys for the student list and the grades list
const STUDENT_KEY = "hamptonStudents";
const GRADE_KEY = "hamptonGrades";

const SUBJECTS = ["English", "Mathematics", "Biology", "Chemistry", "History", "Info. Tech."];

let students = loadList(STUDENT_KEY);
let grades = loadList(GRADE_KEY);
let editId = "";
let shownIds = [];

function loadList(key) {
  let data = localStorage.getItem(key);
  if (data === null) {
    return [];
  }
  return JSON.parse(data);
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function showError(id, text) {
  document.getElementById(id + "Error").innerHTML = text;
  if (text === "") {
    document.getElementById(id).classList.remove("invalid");
  } else {
    document.getElementById(id).classList.add("invalid");
  }
}

function showStatus(id, text, good) {
  let box = document.getElementById(id);
  box.innerHTML = text;
  if (good) {
    box.className = "status good";
  } else {
    box.className = "status bad";
  }
}

function findStudent(id) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].studentId === id) {
      return i;
    }
  }
  return -1;
}

function fullName(student) {
  return student.firstName + " " + student.lastName;
}

function checkStudentId() {
  let value = getValue("studentId").toUpperCase();
  let pattern = /^HS[0-9]{5}$/;

  if (value === "") {
    showError("studentId", "Enter the student ID.");
    return false;
  } else if (!pattern.test(value)) {
    showError("studentId", "Use HS followed by 5 numbers, for example HS26001.");
    return false;
  } else if (editId === "" && findStudent(value) !== -1) {
    showError("studentId", "This student ID is already registered.");
    return false;
  } else {
    showError("studentId", "");
    return true;
  }
}

function checkName(id) {
  let value = getValue(id);
  let pattern = /^[A-Za-z' -]+$/;

  if (value === "") {
    showError(id, "This name is required.");
    return false;
  } else if (value.length < 2) {
    showError(id, "The name must be at least 2 letters.");
    return false;
  } else if (!pattern.test(value)) {
    showError(id, "Use letters only. Spaces, hyphens and apostrophes are allowed.");
    return false;
  } else {
    showError(id, "");
    return true;
  }
}

function checkBirth() {
  let value = getValue("dob");
  let today = new Date();
  let birth = new Date(value);
  let age = today.getFullYear() - birth.getFullYear();

  if (value === "") {
    showError("dob", "Enter the date of birth.");
    return false;
  } else if (birth > today) {
    showError("dob", "Date of birth cannot be in the future.");
    return false;
  } else if (age < 10 || age > 20) {
    showError("dob", "Student must be between 11 and 18 years old.");
    return false;
  } else {
    showError("dob", "");
    return true;
  }
}

function checkChoice(id, text) {
  if (getValue(id) === "") {
    showError(id, text);
    return false;
  } else {
    showError(id, "");
    return true;
  }
}

function checkEmail() {
  let value = getValue("email");
  let pattern = /^\S+@\S+\.\S+$/;

  if (value === "") {
    showError("email", "Enter the parent or guardian email.");
    return false;
  } else if (!pattern.test(value)) {
    showError("email", "Enter a valid email for example jaheimhall11@gmail.com.");
    return false;
  } else {
    showError("email", "");
    return true;
  }
}

function checkPhone() {
  let value = getValue("phone");
  let pattern = /^876-[0-9]{3}-[0-9]{4}$/;

  if (value === "") {
    showError("phone", "Enter the parent/guardian phone number.");
    return false;
  } else if (!pattern.test(value)) {
    showError("phone", "Use the format 876-555-1234.");
    return false;
  } else {
    showError("phone", "");
    return true;
  }
}

function validateStudentForm() {
  let valid = true;

  if (!checkStudentId()) {
    valid = false;
  }
  if (!checkBirth()) {
    valid = false;
  }
  if (!checkName("firstName")) {
    valid = false;
  }
  if (!checkName("lastName")) {
    valid = false;
  }
  if (!checkChoice("level", "Select the student's form.")) {
    valid = false;
  }
  if (!checkChoice("semester", "Select the enrolment semester.")) {
    valid = false;
  }
  if (!checkEmail()) {
    valid = false;
  }
  if (!checkPhone()) {
    valid = false;
  }
  return valid;
}

function saveStudent(event) {
  event.preventDefault();

  if (!validateStudentForm()) {
    showStatus("message", "Please correct the highlighted fields and try again.", false);
    return;
  }

  let student = {
    studentId: getValue("studentId").toUpperCase(),
    firstName: getValue("firstName"),
    lastName: getValue("lastName"),
    dob: getValue("dob"),
    level: getValue("level"),
    semester: getValue("semester"),
    email: getValue("email"),
    phone: getValue("phone"),
    status: getValue("status")
  };

  let text = "";
  if (editId === "") {
    students.push(student);
    text = fullName(student) + " was registered successfully.";
  } else {
    students[findStudent(editId)] = student;
    text = fullName(student) + "'s profile was updated.";
  }

  saveList(STUDENT_KEY, students);
  resetForm();
  showStatus("message", text, true);
  refreshPage();
}

function editStudent(index) {
  let student = students[index];
  resetForm();
  editId = student.studentId;

  document.getElementById("studentId").value = student.studentId;
  document.getElementById("studentId").readOnly = true;
  document.getElementById("firstName").value = student.firstName;
  document.getElementById("lastName").value = student.lastName;
  document.getElementById("dob").value = student.dob;
  document.getElementById("level").value = student.level;
  document.getElementById("semester").value = student.semester;
  document.getElementById("email").value = student.email;
  document.getElementById("phone").value = student.phone;
  document.getElementById("status").value = student.status;

  document.getElementById("heading").innerHTML = "Update Student: " + fullName(student);
  document.getElementById("register").innerHTML = "Update Student";
  document.getElementById("cancel").hidden = false;
  window.location.href = "#registry";
}

function deleteStudent(index) {
  let student = students[index];

  if (!confirm("Delete " + fullName(student) + " (" + student.studentId + ")? Their grades will also be removed.")) {
    return;
  }

  let keptStudents = [];
  for (let i = 0; i < students.length; i++) {
    if (i !== index) {
      keptStudents.push(students[i]);
    }
  }
  students = keptStudents;

  // Removes the deleted student's grades
  let keptGrades = [];
  for (let i = 0; i < grades.length; i++) {
    if (grades[i].studentId !== student.studentId) {
      keptGrades.push(grades[i]);
    }
  }
  grades = keptGrades;

  saveList(STUDENT_KEY, students);
  saveList(GRADE_KEY, grades);

  if (editId === student.studentId) {
    resetForm();
  }
  showStatus("message", fullName(student) + " was removed from the registry.", true);
  refreshPage();
}

function resetForm() {
  document.getElementById("registration").reset();
  editId = "";
  document.getElementById("studentId").readOnly = false;
  document.getElementById("heading").innerHTML = "Register New Student";
  document.getElementById("register").innerHTML = "Register Student";
  document.getElementById("cancel").hidden = true;
  document.getElementById("message").innerHTML = "";

  let fields = ["studentId", "dob", "firstName", "lastName", "level", "semester", "email", "phone"];
  for (let i = 0; i < fields.length; i++) {
    showError(fields[i], "");
  }
}

function showStudents() {
  let search = getValue("search").toLowerCase();
  let filter = getValue("filter");
  let rows = "";

  for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let name = fullName(student);
    let semesterMatch = (filter === "All" || student.semester === filter);
    let searchMatch = (name.toLowerCase().indexOf(search) !== -1 || student.studentId.toLowerCase().indexOf(search) !== -1);

    if (semesterMatch && searchMatch) {
      rows += "<tr>";
      rows += "<td>" + student.studentId + "</td>";
      rows += "<td>" + name + "</td>";
      rows += "<td>" + student.level + "</td>";
      rows += "<td>" + student.semester + "</td>";
      rows += "<td>" + student.email + "</td>";
      rows += "<td>" + student.phone + "</td>";
      rows += "<td><span class='badge " + student.status.toLowerCase() + "'>" + student.status + "</span></td>";
      rows += "<td><button type='button' class='small edit' onclick='editStudent(" + i + ")'>Edit</button>";
      rows += "<button type='button' class='small delete' onclick='deleteStudent(" + i + ")'>Delete</button></td>";
      rows += "</tr>";
    }
  }

  if (rows === "") {
    rows = "<tr><td colspan='8' class='empty'>No students found.</td></tr>";
  }
  document.getElementById("students").innerHTML = rows;
}

function findGrade(id, subject) {
  for (let i = 0; i < grades.length; i++) {
    if (grades[i].studentId === id && grades[i].subject === subject) {
      return i;
    }
  }
  return -1;
}

function getLetter(average) {
  if (average >= 80) {
    return "A";
  } else if (average >= 70) {
    return "B";
  } else if (average >= 60) {
    return "C";
  } else if (average >= 50) {
    return "D";
  } else {
    return "F";
  }
}

function showGrades() {
  let term = getValue("term");
  let year = getValue("year");
  let rows = "";
  shownIds = [];

  for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let active = (student.status === "Active");
    let termMatch = (term === "All" || student.semester === term);
    let yearMatch = (year === "All" || student.level === year);

    if (active && termMatch && yearMatch) {
      let row = shownIds.length;
      let total = 0;
      let count = 0;
      shownIds.push(student.studentId);

      rows += "<tr>";
      rows += "<td>" + student.studentId + "</td>";
      rows += "<td>" + fullName(student) + "</td>";

      for (let s = 0; s < SUBJECTS.length; s++) {
        let score = "";
        let index = findGrade(student.studentId, SUBJECTS[s]);
        if (index !== -1) {
          score = grades[index].score;
          total = total + grades[index].score;
          count++;
        }
        rows += "<td><input type='text' maxlength='3' id='score" + row + "x" + s + "' value='" + score + "'></td>";
      }

      if (count > 0) {
        let average = total / count;
        rows += "<td>" + average.toFixed(1) + "</td>";
        rows += "<td>" + getLetter(average) + "</td>";
      } else {
        rows += "<td>-</td><td>-</td>";
      }
      rows += "</tr>";
    }
  }

  if (rows === "") {
    rows = "<tr><td colspan='10' class='empty'>No active students match this semester and form.</td></tr>";
  }
  document.getElementById("matrix").innerHTML = rows;
}

function checkScore(text) {
  let pattern = /^[0-9]+$/;

  if (text === "") {
    return true;
  } else if (!pattern.test(text)) {
    return false;
  } else if (parseInt(text) > 100) {
    return false;
  } else {
    return true;
  }
}

function saveGrades() {
  if (shownIds.length === 0) {
    showStatus("notice", "There are no students in this list to save grades for.", false);
    return;
  }

  let badCount = 0;
  for (let i = 0; i < shownIds.length; i++) {
    for (let s = 0; s < SUBJECTS.length; s++) {
      let box = document.getElementById("score" + i + "x" + s);
      if (checkScore(box.value.trim())) {
        box.classList.remove("invalid");
      } else {
        box.classList.add("invalid");
        badCount++;
      }
    }
  }

  if (badCount > 0) {
    showStatus("notice", badCount + " score(s) are not valid. Enter whole numbers from 0 to 100.", false);
    return;
  }

  // Keeps grades for students not shown in the table and also adds the scores typed in on screen
  let newGrades = [];
  for (let i = 0; i < grades.length; i++) {
    if (shownIds.indexOf(grades[i].studentId) === -1) {
      newGrades.push(grades[i]);
    }
  }

  for (let i = 0; i < shownIds.length; i++) {
    for (let s = 0; s < SUBJECTS.length; s++) {
      let text = document.getElementById("score" + i + "x" + s).value.trim();
      if (text !== "") {
        newGrades.push({ studentId: shownIds[i], subject: SUBJECTS[s], score: parseInt(text) });
      }
    }
  }
  grades = newGrades;

  saveList(GRADE_KEY, grades);
  showGrades();
  updateSummary();
  showStatus("notice", "Grades saved for " + shownIds.length + " student(s).", true);
}

function updateSummary() {
  let activeCount = 0;
  for (let i = 0; i < students.length; i++) {
    if (students[i].status === "Active") {
      activeCount++;
    }
  }
  document.getElementById("total").innerHTML = students.length;
  document.getElementById("active").innerHTML = activeCount;
  document.getElementById("inactive").innerHTML = students.length - activeCount;
  document.getElementById("graded").innerHTML = grades.length;
}

function refreshPage() {
  showStudents();
  showGrades();
  updateSummary();
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("open");
}

refreshPage();
