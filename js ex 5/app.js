// Chapter 35-38

// // Q 1
// function showDateTime() {
//     document.write(new Date());
// }
// showDateTime();


// // Q 2
// function greetUser(firstName, lastName) {
//     document.write("Hello " + firstName + " " + lastName);
// }
// greetUser("Ali", "Khan");


// // Q 3
// function addNumbers(num1, num2) {
//     return num1 + num2;
// }
// document.write(addNumbers(5, 10));


// // Q 4
// function calculator(num1, num2, operator) {
//     if (operator === "+") {
//         return num1 + num2;
//     } else if (operator === "-") {
//         return num1 - num2;
//     } else if (operator === "*") {
//         return num1 * num2;
//     } else if (operator === "/") {
//         return num1 / num2;
//     } else {
//         return "Invalid operator";
//     }
// }
// document.write(calculator(10, 5, "+"));


// // Q 5
// function square(num) {
//     return num * num;
// }
// document.write(square(6));


// // Q 6
// function factorial(n) {
//     var fact = 1;
//     for (var i = 1; i <= n; i++) {
//         fact = fact * i;
//     }
//     return fact;
// }
// document.write(factorial(5));


// // Q 7
// function counting(start, end) {
//     for (var i = start; i <= end; i++) {
//         document.write(i + "<br>");
//     }
// }
// counting(1, 10);


// // Q 8
// function calculateHypotenuse(base, perpendicular) {
//     function calculateSquare(x) {
//         return x * x;
//     }

//     var hypotenuse = calculateSquare(base) + calculateSquare(perpendicular);
//     return Math.sqrt(hypotenuse);
// }
// document.write(calculateHypotenuse(3, 4));


// // Q 9 (i) arguments as values
// function areaRectangle(width, height) {
//     return width * height;
// }
// document.write(areaRectangle(5, 10));


// // Q 9 (ii) arguments as variables
// var w = 7;
// var h = 3;
// document.write(areaRectangle(w, h));


// // Q 10
// function isPalindrome(str) {
//     var reverse = str.split("").reverse().join("");
//     if (str === reverse) {
//         return "Palindrome";
//     } else {
//         return "Not Palindrome";
//     }
// }
// document.write(isPalindrome("madam"));


// // Q 11
// function capitalizeWords(str) {
//     var words = str.split(" ");
//     for (var i = 0; i < words.length; i++) {
//         words[i] = words[i][0].toUpperCase() + words[i].slice(1);
//     }
//     return words.join(" ");
// }
// document.write(capitalizeWords("the quick brown fox"));

// // Q 12
// function longestWord(str) {
//     var words = str.split(" ");
//     var longest = "";

//     for (var i = 0; i < words.length; i++) {
//         if (words[i].length > longest.length) {
//             longest = words[i];
//         }
//     }
//     return longest;
// }
// document.write(longestWord("Web Development Tutorial"));


// // Q 13
// function countLetter(str, letter) {
//     var count = 0;

//     for (var i = 0; i < str.length; i++) {
//         if (str[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// }
// document.write(countLetter("JSResourceS.com", "o"));


// // Q 14 - Circumference
// function calcCircumference(radius) {
//     var circumference = 2 * 3.142 * radius;
//     document.write("The circumference is " + circumference);
// }
// calcCircumference(5);


// // Q 14 - Area
// function calcArea(radius) {
//     var area = 3.142 * radius * radius;
//     document.write("The area is " + area);
// }
// calcArea(5);


// -------------------------------------------------------------------------------------