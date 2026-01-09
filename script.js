// This is statement using variables
// This will display greetings depending on the time of day
var today = new Date(); // Creates a new date object
var hourNow = today.getHours(); // Finds the current time
var greeting;

// If/else
// Will show the correct greeting based on the time of day
if (hourNow > 10) {
    greeting = 'Good Evening!';
} else if (hourNow > 12) {
    greeting = 'Good Afternoon!';
} else if (hourNow > 0) {
    greeting = 'Good Morning!';
} else {
    greeting = 'Welcome!';
}

document.write('<h1>' + greeting + '</h1>');

// Console log to match the greeting
    console.log(greeting);

// Switch
let day = 2;
switch (day) {
    case 1:
        console.log("Today is Monday");
        break;
    case 2:
        console.log("Today is Tuesday");
        break;
    case 3:
        console.log("Today is Wednesday");
        break;
    case 4:
        console.log("Today is Thursday");
        break;
    case 5:
        console.log("Today is Friday");
        break;
    case 6:
        console.log("Today is Saturday");
        break;
    case 7:
        console.log("Today is Sunday");
        break;
}


// FUNCTIONS
        
// Named function
        function namedFunction() {
        console.log("This is a named function");
        }
        namedFunction();

        
// Anonymous function assigned to a variable
        let greet = function(name) {
            console.log("Hi there, " + name + "!");
        };
        greet("Buddy");



// Array of strings
let fruits = ["apple", "banana", "cherry"];

// Array of numbers
let numbers = [1, 2, 3, 4];


// Using Loops through array

for (let i = 0; i < fruits.length; i++) {
    console.log("Fruit:", fruits[i]);
}

for (let num of numbers) {
    console.log("Number:", num);
}












