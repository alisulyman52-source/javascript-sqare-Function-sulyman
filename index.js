
//ASSIGNMENT
// EXERCISE 1
// sontn(1)
let a = 20;
let b = 4;
// solution
let add = a + b;
console.log(add)

let minus = a - b;
console.log(minus)

let Times = a * b;
console.log(Times)

let Division = a / b;
console.log(Division)

// EXERCISE TWO
let num = 11;
let str = "11";
let str2 ="eleven"
let isPresent = true;
let firstName ="Frodo";
let lastName ="Baggins";

// solun 1
let myValue_1 = num + str;
console.log(myValue_1)
// Ans = 1111
let myValue_2 = num + str2;
console.log(myValue_2)
// Ans = 11eleven
let myValue_3 = num + isPresent;
console.log(myValue_3)
// Ans = 12
let myValue_4 = firstName + num;
console.log(myValue_4)
// Ans = Frodo11
let myValue_5 = isPresent + str;
console.log(myValue_5)
// Ans = true11
let myValue_6 = firstName + lastName;
console.log(myValue_6)
// Ans = FrodoBaggins
// EXERCISE 3
let val = 5;
let str3 = "5";
let str4 = "five"
let isAwake = false;

// soln 1
let myVal_1 = val == str3;
console.log(myVal_1)
Ans = true

let myVal_2 = val === str3;
console.log(myVal_2)
 Ans = false

let myVal_3 = !isAwake;
console.log(myVal_3)
 Ans = true

let myVal_4 = ("eleven" == str4 && val >= str3);
console.log(myVal_4)
 Ans = false

console.log(!isAwake || isAwake);
ans = true

let myVal_6 = 0 == false;
console.log(myVal_6)
Ans = true

let myVal_7 = 0 === false;
console.log(myVal_7)
Ans = false

let myVal_8 = 0 != false;
console.log(myVal_8)
Ans = false

// soln 9
let myVal_9 = 0 !== false;
console.log(myVal_9)
Ans = true


//A theatre offers student discounts but only on weekdays, they also offer a discount to senior citizens at anytime
//write a javascript code to output
//1. you qualified for a discounted ticket or regular ticket pricing applies.

let is_student = true
let is_senior_citizen = false
let day = 'wednesday'

if((is_student && day !== "Saturday" && day !== "Sunday") || is_senior_citizen ){
    console.log('you qualified for a discounted ticket')
} else{
     console.log('regular ticket pricing applies')
}

// ASSIGNMENT
//  solution 1.

for(let decreaseCount = 10; decreaseCount >=1; decreaseCount-- ){
    console.log(decreaseCount)
    // the number will start count from 10 to 9 and so on decreasingly
}
console.log("Blast of at the end")

// solution 2

let sum = 0;
for(let num = 0; num <= 20; num ++){
    sum = sum + num;
    // this is it 0+1+2 = 3 and so on, 
    // if we log the sum inside the block it will
    //  show the iteration of each step
}
console.log(sum)

// solution 3

for  (let num = 1; num <= 50; num ++){
    // this will show the iteration from 1 to 50
    console.log(num)
}
// solution 3i
for (let find = 1; find <= 30; find ++ ){
    if( find % 3 === 0 ){
        console.log("Fizz")
    }
}
// solution 3ii
for (let find = 1; find <= 30; find ++ ){
    if( find % 5 === 0 ){
        console.log("Buzz")
    }
}
//  solution 3iii

for ( let find = 1; find <= 30; find ++){
    
    if(find % 3 === 0 && find % 5 === 0){
        // if number is divissible by both 3 and 5 it print "FizzBuzz"
        console.log("FizzBuzz");
    }else if( find % 3 === 0){
        // otherwise number is divissible by 3 it print "Fizz"
        console.log("Fizz");
    }else if(find % 5 === 0){
        // otherwise number is divissible by 5 it print "Buzz"
        console.log("Buzz")
    }else{
        //else print other number available within the condition
        console.log(find)
    }
}

// THE ASSIGNMENT TO BE COMPLETED

let pin = 1234;
let attempts = 0;

while (attempts < 3) {
    let enteredPin = Number(("Enter your PIN"));
    // let enteredPin = Number(prompt("Enter your PIN"));

    if (enteredPin === pin) {
        console.log("Access granted");
        break;
    } else {
        attempts++;
        console.log("Incorrect PIN");
    }
}

if (attempts === 3) {
    console.log("Too many attempts. You have been logged out.");
}

//write a function that converts temperature in degree fahrenheit to degree celsius and also from degree celsius to degree fahrenheit

//c = (f - 32) * 5/9
//f = c * 9/5 + 32

// SOLUTION 
// temperature in fahrenheit
let temperature1 = F_to_C(86)
function  F_to_C(fahrenheit){
return(fahrenheit - 32) * 5/9;
// 86 that is passed in to the function as F, is evaluated together with the expression
// and the temperature value gotten in fahreheight is sent back to the caller
// without returen, the function will not give the product back
//  which is the calculated value
}
console.log(temperature1)

// temperature in Celsius
let temperature2 = C_to_F(30)
function  C_to_F (celsius){
return(celsius * 9/5) + 32;
// 30 that is passed in to the function as C, is evaluated together with the expression
// and the temperature value gotten in fahreheight is sent back to the caller
// without returen, the function will not give the product back
//  which is the calculated value
}
console.log(temperature2)

// ASSIGNMENT


// Create a function named checkEntry.
// ​It should accept two parameters: age (a number) and isVIP (a boolean: true or false).
// ​Rule 1: If isVIP is true, return "Access Granted: Welcome VIP!" immediately.
// ​Rule 2: If they are not a VIP, they must be 21 or older. If they are under 21, return "Access Denied: Too young!".
// ​Rule 3: If they pass both checks, return "Access Granted: Enjoy the night!".

function checkEntry(age, isVIP) {
    if (isVIP === true) {
        return "Access Granted: Welcome VIP!";
    }
    if (age < 21) {
        return ("Access Denied: too young!");
    } else {
        return ("Access Granted: Enjoy the night")
    }
}
console.log(checkEntry(20, true))
console.log(checkEntry(17, false))
console.log(checkEntry(24, false))

// OR
function checkEntry(age, isVIP) {
    if (isVIP === true) {
        return "Access Granted: Welcome VIP!";
    } else {
        if (age >= 21) {
            return ("Access granted: Enjoy the night");
        } else {
            return ("Access denied: too young")
        }
    }
}
console.log(checkEntry(22, true))
console.log(checkEntry(25, false))
console.log(checkEntry(17, false))


// assignment
//  Write a function named calculateDogAge that:
// takes 1 argument: your puppy's age.
// calculates your dog's age based on the conversion rate of 1 human year to 7 dog years.
// outputs the result to the screen like so: "Your doggie is NN years old in dog years!"
// Call the function three times with different sets of values.
// Bonus: Add an additional argument to the function that takes the conversion rate of human to dog years.

// Create a function called calcCircumfrence; Pass the radius to the function.
// Calculate the circumference based on the radius, and output "The circumference is NN".
// Create a function called calcArea: Pass the radius to the function.
// Calculate the area based on the radius, and output "The area is NN".

// SOLUTION
function calculateDogA(puppyAge, conversionR){
    let dogYears = puppyAge * conversionR;
    return  "Your doggie is:" + " " + dogYears + 'years old in dog year';
}
console.log( calculateDogA(5, 7))
console.log(calculateDogA(2, 7))
 
//calArea
function calArea(radius) {
    let area = Math.PI * radius ** 2;
    area = area.toFixed(2)
    return area + 'cm**2';
}
console.log(calArea(50))

//calCircumference

function calCircumference(radius) {
    let circumference = (2 * Math.PI * radius).toFixed(2);
    return circumference + 'cm';

}
console.log(calCircumference(50))

            //ASSIGNMENT 
            //SOLUTION 1
//capitalize first letter of a sentence
function capitalize (jsStringExercise){
    return jsStringExercise[0].toUpperCase() +
    jsStringExercise.slice(1);
}
console.log(capitalize("js string exercise"));

    
//capitalize the first letter of each word in a string

function capitalize_words(text) {
    let firstLetter;
    let adding = " ";
    let newArray = text.split(" ");
    for (let i = 0; i < newArray.length; i++) {
        let item = newArray[i]
        for (let k = 0; k < item.length; k++) {
            firstLetter = item.at(0).toUpperCase();
        }
        adding += firstLetter + item.slice(1) + " ";
    }
    return adding.trimStart();
}
console.log(capitalize_words('js string exercise'))


//ASSIGNMENT
//solution
function truncate_string(start, end){
    let myString = start.substring(0, end)
    return myString
}
console.log(truncate_string("Robin Singh", 4))


//assignment
//solution1
var arr1 = [-3, 8, 7, 6, 5, 4, 3, 2, 1];
let newAr = arr1.sort()
// the two methods gives the same result
let newArr1 = arr1.sort((a, b) => a-b);
console.log(newArr1)
console.log(newAr)

//solution 2
let listOfNumber =[5, 3, 4,]
function sum_squares(vector){
    sum = 0;
    for(let i = 0; i < vector.length; i++) { 
        sum += vector [i] **2;
    }
    return sum;
}
console.log(sum_squares(listOfNumber))
//or

let vectorA = [5, 3, 4]
let sum_square = 5 * 5 + 3 * 3 + 4 * 4
console.log(sum_square)

 // solution3