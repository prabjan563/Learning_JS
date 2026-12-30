console.log("Hello World")


//var
var name = "Prabjan";
var age = 21;
console.log(name);
console.log(age);

// let
let name1 = "Prabjan";
let age1 = 21;
console.log(name1);
console.log(age1);

//const
const pi = 3.14159;
console.log(pi);

// variable example
let playerName = "Player 1";
let health = 100;
let speed = 5.5;
let isAlive = true;
let weapon = null;

console.log(playerName);
console.log(health);
console.log(speed);
console.log(isAlive);
console.log(weapon);
console.log(typeof playerName)
console.log(typeof health)
console.log(typeof speed)

// Operators
//Arthemetic
let a = 10;
let b = 5;

console.log(a + b);  // Addition
console.log(a - b);  // Subtraction
console.log(a * b);  // Multiplication
console.log(a / b);  // Division
console.log(a % b);  // Modulus
console.log(a ** b); // Exponentiation

// icr/dcr
let i = 10;
i++;
console.log(i);  // 11
i--;
console.log(i);  // 10

//comparision
let a1 = 10;
let b1 = 20;

console.log(a1 == b1);
console.log(a1 === b1);

// Taking User Input
let name2 = prompt("Enter your name:");

console.log(name2);


// Simle Practice Program 

let playerName1 = prompt("Enter player name:")
let health1 = 100;
let attack = 25;
let remhealth = health1 - attack

console.log("Nmae of player:" ,playerName1);
console.log("Initial Health:", health1);
console.log("Attack Damage:", attack);
console.log("Remaining Helth:", remhealth);
