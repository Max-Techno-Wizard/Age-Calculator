const {question: prompt} = require("readline-sync");

const appName = "Age Calculator";

let firstName = prompt("What is your first name?");
let lastName = prompt("What is your last name?");

let birthYear = prompt("What year were you born?");
let currentYear = prompt("What year are we in?");

let fullName = firstName + " " + lastName;
let welcomeMessage = "Welcome to the " + appName + ", " + firstName;


console.log(welcomeMessage);
// console.log(fullName);
console.log(currentYear - birthYear);

