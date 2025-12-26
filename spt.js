// q1

function showDateTime() {
  document.write(new Date());
}
showDateTime();


//q2

function greetUser(firstName, lastName) {
  alert("Hello " + firstName + " " + lastName);
}
greetUser("Rafay", "Shahzad");

//q3

function addNumbers(num1, num2) {
  return num1 + num2;
}
alert(addNumbers(5, 7));


// q4

function calculator(num1, num2, operator) {
  if (operator === "+") return num1 + num2;
  if (operator === "-") return num1 - num2;
  if (operator === "*") return num1 * num2;
  if (operator === "/") return num1 / num2;
}
document.write(calculator(10, 5, "*"));


//q5

function square(num) {
  return num * num;
}
alert(square(6));


//q6

function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
alert(factorial(5));

//q7

function counting(start, end) {
  for (let i = start; i <= end; i++) {
    document.write(i + "<br>");
  }
}
counting(1, 10);


//q8

function calculateHypotenuse(base, perpendicular) {
  function calculateSquare(num) {
    return num * num;
  }
  let hypotenuse = Math.sqrt(
    calculateSquare(base) + calculateSquare(perpendicular)
  );
  return hypotenuse;
}
document.write(calculateHypotenuse(3, 4));


//q9

function area(width, height) {
  return width * height;
}
alert(area(5, 10));
//
let w = 6;
let h = 8;
alert(area(w, h));

//q10

function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}
alert(isPalindrome("madam"));


// q11

function capitalizeWords(str) {
  let words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}
document.write(capitalizeWords("the quick brown fox"));


// 12

function longestWord(str) {
  let words = str.split(" ");
  let longest = "";
  for (let word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}
document.write(longestWord("Web Development Tutorial"));


//13

function countLetter(str, letter) {
  let count = 0;
  for (let char of str) {
    if (char === letter) {
      count++;
    }
  }
  return count;
}
document.write(countLetter("JSResourceS.com", "o"));


//14

function calcCircumference(radius) {
  let circumference = 2 * Math.PI * radius;
  document.write("The circumference is " + circumference.toFixed(2) + "<br>");
}
function calcArea(radius) {
  let area = Math.PI * radius * radius;
  document.write("The area is " + area.toFixed(2));
}

calcCircumference(5);
calcArea(5);




