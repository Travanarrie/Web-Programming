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


const STUDENT_KEY = "hamptonStudents";
const PAYMENT_KEY = "hamptonPayments";

const FEES = {
  "Form 1": 45000,
  "Form 2": 45000,
  "Form 3": 45000,
  "Form 4": 50000,
  "Form 5": 50000,
  "Form 6": 60000
};

let students = loadList(STUDENT_KEY);
let payments = loadList(PAYMENT_KEY);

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

function showStatus(text, good) {
  let box = document.getElementById("message");
  box.innerHTML = text;
  if (good) {
    box.className = "status good";
  } else {
    box.className = "status bad";
  }
}

function money(amount) {
  return "$" + amount.toFixed(2);
}

function addZero(number) {
  if (number < 10) {
    return "0" + number;
  }
  return number;
}

function getToday() {
  let today = new Date();
  return today.getFullYear() + "-" + addZero(today.getMonth() + 1) + "-" + addZero(today.getDate());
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

function getFee(student) {
  return FEES[student.level];
}

function getPaid(id) {
  let total = 0;
  for (let i = 0; i < payments.length; i++) {
    if (payments[i].studentId === id) {
      total = total + payments[i].amount;
    }
  }
  return total;
}

function getBalance(student) {
  return getFee(student) - getPaid(student.studentId);
}

function getStatus(student) {
  if (getBalance(student) <= 0) {
    return "Paid";
  } else if (getPaid(student.studentId) > 0) {
    return "Pending";
  } else {
    return "Outstanding";
  }
}

function nextReceipt() {
  let highest = 1000;
  for (let i = 0; i < payments.length; i++) {
    let number = parseInt(payments[i].receipt.substring(2));
    if (number > highest) {
      highest = number;
    }
  }
  return "RC" + (highest + 1);
}

function fillStudents() {
  let options = "<option value=''>-- Select Student --</option>";
  for (let i = 0; i < students.length; i++) {
    options += "<option value='" + students[i].studentId + "'>" + students[i].studentId + " - " + fullName(students[i]) + "</option>";
  }
  document.getElementById("student").innerHTML = options;
}

function checkStudent() {
  if (getValue("student") === "") {
    showError("student", "Select a student.");
    return false;
  } else {
    showError("student", "");
    return true;
  }
}

function checkAmount() {
  let value = getValue("amount");
  let pattern = /^[0-9]+(\.[0-9]{1,2})?$/;
  let index = findStudent(getValue("student"));

  if (value === "") {
    showError("amount", "Enter the amount paid.");
    return false;
  } else if (!pattern.test(value) || parseFloat(value) <= 0) {
    showError("amount", "Enter an amount greater than 0, for example 15000 or 15000.50.");
    return false;
  } else if (index !== -1 && getBalance(students[index]) <= 0) {
    showError("amount", "This student's fees are already paid in full.");
    return false;
  } else if (index !== -1 && parseFloat(value) > getBalance(students[index])) {
    showError("amount", "Amount is more than the balance of " + money(getBalance(students[index])) + ".");
    return false;
  } else {
    showError("amount", "");
    return true;
  }
}

function checkDate() {
  let value = getValue("date");

  if (value === "") {
    showError("date", "Enter the payment date.");
    return false;
  } else if (new Date(value) > new Date()) {
    showError("date", "Payment date cannot be in the future.");
    return false;
  } else {
    showError("date", "");
    return true;
  }
}

function checkMethod() {
  if (getValue("method") === "") {
    showError("method", "Select how the payment was made.");
    return false;
  } else {
    showError("method", "");
    return true;
  }
}

function validatePayment() {
  let valid = true;

  if (!checkStudent()) {
    valid = false;
  }
  if (!checkAmount()) {
    valid = false;
  }
  if (!checkDate()) {
    valid = false;
  }
  if (!checkMethod()) {
    valid = false;
  }
  return valid;
}

function savePayment(event) {
  event.preventDefault();

  if (!validatePayment()) {
    showStatus("Please correct the highlighted fields and try again.", false);
    return;
  }

  let payment = {
    receipt: nextReceipt(),
    studentId: getValue("student"),
    amount: parseFloat(getValue("amount")),
    date: getValue("date"),
    method: getValue("method")
  };

  payments.push(payment);
  saveList(PAYMENT_KEY, payments);

  document.getElementById("payment").reset();
  document.getElementById("date").value = getToday();
  showStatus("Payment " + payment.receipt + " of " + money(payment.amount) + " was saved.", true);
  refreshPage();
}

function removePayment(index) {
  let receipt = payments[index].receipt;

  if (!confirm("Remove payment " + receipt + "? Only do this to correct a mistake.")) {
    return;
  }

  let kept = [];
  for (let i = 0; i < payments.length; i++) {
    if (i !== index) {
      kept.push(payments[i]);
    }
  }
  payments = kept;

  saveList(PAYMENT_KEY, payments);
  showStatus("Payment " + receipt + " was removed.", true);
  refreshPage();
}

function showAccounts() {
  let search = getValue("search").toLowerCase();
  let filter = getValue("filter");
  let rows = "";

  for (let i = 0; i < students.length; i++) {
    let student = students[i];
    let name = fullName(student);
    let status = getStatus(student);
    let statusMatch = (filter === "All" || status === filter);
    let searchMatch = (name.toLowerCase().indexOf(search) !== -1 || student.studentId.toLowerCase().indexOf(search) !== -1);

    if (statusMatch && searchMatch) {
      rows += "<tr>";
      rows += "<td>" + student.studentId + "</td>";
      rows += "<td>" + name + "</td>";
      rows += "<td>" + student.level + "</td>";
      rows += "<td>" + money(getFee(student)) + "</td>";
      rows += "<td>" + money(getPaid(student.studentId)) + "</td>";
      rows += "<td>" + money(getBalance(student)) + "</td>";
      rows += "<td><span class='badge " + status.toLowerCase() + "'>" + status + "</span></td>";
      rows += "</tr>";
    }
  }

  if (rows === "") {
    rows = "<tr><td colspan='7' class='empty'>No accounts to show.</td></tr>";
  }
  document.getElementById("accounts").innerHTML = rows;
}

// to show the newest paymentfirst
function showHistory() {
  let rows = "";

  for (let i = payments.length - 1; i >= 0; i--) {
    let payment = payments[i];
    let index = findStudent(payment.studentId);
    let name = payment.studentId + " (no longer registered)";

    if (index !== -1) {
      name = payment.studentId + " - " + fullName(students[index]);
    }

    rows += "<tr>";
    rows += "<td>" + payment.receipt + "</td>";
    rows += "<td>" + payment.date + "</td>";
    rows += "<td>" + name + "</td>";
    rows += "<td>" + money(payment.amount) + "</td>";
    rows += "<td>" + payment.method + "</td>";
    rows += "<td class='noprint'><button type='button' class='small' onclick='removePayment(" + i + ")'>Remove</button></td>";
    rows += "</tr>";
  }

  if (rows === "") {
    rows = "<tr><td colspan='6' class='empty'>No payments recorded yet.</td></tr>";
  }
  document.getElementById("history").innerHTML = rows;
}

function updateSummary() {
  let fees = 0;
  let collected = 0;
  let owing = 0;
  let cleared = 0;

  for (let i = 0; i < students.length; i++) {
    let balance = getBalance(students[i]);
    fees = fees + getFee(students[i]);
    collected = collected + getPaid(students[i].studentId);
    if (balance > 0) {
      owing = owing + balance;
    } else {
      cleared++;
    }
  }

  document.getElementById("fees").innerHTML = money(fees);
  document.getElementById("collected").innerHTML = money(collected);
  document.getElementById("owing").innerHTML = money(owing);
  document.getElementById("cleared").innerHTML = cleared;
}

function refreshPage() {
  showAccounts();
  showHistory();
  updateSummary();
}

function printReport() {
  window.print();
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("open");
}

fillStudents();
document.getElementById("date").value = getToday();
refreshPage();