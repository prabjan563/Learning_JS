// Conditional Statements in JavaScript

// if
let age = 20;
if (age >= 18) {
    console.log("You are eligible to vote.");
}

// if-else
let number = 15;

if (number % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}

//if-else-if Ladder
let marks = 85;

if (marks >= 90) {
    console.log("Grade A+");
} else if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else if (marks >= 45) {
    console.log("Grade D");
} else {
    console.log("Fail");
}

//Nested if Statement
let username = 'admin';
let password = "12345";

if (username === "admin"){
    if(password === "12345")
    {
        console.log("logged in");
    } else {
        console.log("incorrect password");
    }
}
else{
    console.log("incorrect username....")
}

// switch
let day = 3;

switch (day) {

    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}

// Ternary Operator
// condition ? expression1 : expression2;
let age1 = 20;
let result = age1 >= 18 ? "Adult" : "Minor";
console.log(result);

//AND operator
let age2 = 22;
let hasLicense = true;
if (age2 >= 18 && hasLicense === true) {
    console.log("You can drive.");
}

// Fighting Game Health System
let playerHealth = 100;
let enemyHealth = 75;

let attackDamage = 30;

console.log("Player Health:", playerHealth);
console.log("Enemy Health:", enemyHealth);

enemyHealth = enemyHealth - attackDamage;

console.log("Enemy attacked!");

console.log("Enemy Remaining Health:", enemyHealth);

if (enemyHealth <= 0) {
    console.log("Player Wins!");
} else if (enemyHealth <= 30) {
    console.log("Enemy is critically injured!");
} else {
    console.log("Enemy is still fighting!");
}