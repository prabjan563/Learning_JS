// creating array
let fruits = ["apple", "banana", "mango", "orange"]

console.log(fruits[0]);
console.log(fruits)

// Updating array elements
let students = ["Ram", "Shyam", "Hari"];
students[1] = "Sita";
console.log(students);

/*
 Array properties
A. length = Returns the number of elements
*/
let x = students.length
console.log(x)

// push 
students.push("shyam")

//pop() -- removes the last element
students.pop()

// unshift() -- adds elements at the begening
// shift() ---- removes first element
// includes() -- checks whether an element exists
// indexof() --- returns the index of the elements
// sort() ------ sorts array elements

//Looping Through Arrays

let marks = [60, 60, 34, 80, 45];

for (let i = 0; i< marks.length; i++)
{
    console.log(marks[i]);
}

let fruitss = ["Apple", "Mango", "Banana"];

for (let fruit of fruitss) {
    console.log(fruit);
}

let numbers = [1, 2, 3, 4, 5];
let result = numbers.map(num => num * 2);
console.log(result);