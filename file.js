//String Manipulation Functions

//  a function that reverses a given string
// 1_Defining the function
function reverseString(str) {
  return str.split("").reverse();
}

// 2_Calling the functon
str = "Google";
console.log(reverseString(str)); // prints elgoog

// a function that counts the number of characters in a string
// 1_Defining the function
function countCharacters(str) {
  str.length;
}

// 2_Calling the functon
str = "Ameni";
console.log(countCharacters(str)); // prints 5

// a function that capitalizes the first letter of each word in a sentence
// 1_Defining the function
// check the sentence is a "String"
function capitalizeFirstLettre(sentence) {
  if ((typeof sentence === "String", sentence.length === 0)) {
    return sentence;
  } else {
    return sentence.chartAt(0).toUpperCase() + sentence.slice(1);
  }
}

// 2_Calling the functon
sentence = "hello world ";
console.log(capitalizeFirstLettre(sentence)); // prints " Hello World"

// Array Functions

// functions to find the maximum and minimum values in an array of numbers.
// functions to find the maximum value in an array of numbers.
// 1_Defining the function
function findMaximum(arr) {
  // check if the input is an array
  if (arr.length === 0) {
    return undefined;
  } else {
    return Math.max(...arr);
  }
}
// 2_Calling the function
arr = [1, 5, 8, 0, 9];
console.log(findMaximum(arr)); // prints 9

// functions to find the minimum value in an array of numbers.
// 1_Defining the function
function findMinimum(arr) {
  // check if the input is an array
  if (arr.length === 0) {
    return undefined;
  } else {
    return Math.min(...arr);
  }
}
// 2_Calling the function
arr = [1, 5, 8, 0, 9];
console.log(findMinimum(arr)); // prints 0

// a function that calculates the sum of all elements in an array.
// 1_Defining the function
function totalSumArray(arr) {
  return arr.reduce(
    (accumulator, currentValue) => accumulator + currentValue,
    0
  );
}
// 2_Calling the function
arr = [1, 6, 3, 0];
console.log(totalSumArray(arr)); // prints 10

//a function that filters out elements from an array based on a given condition.
// 1_Defining the function
function filterArray(arr, condition) {
  return arr.filter(condition);
}
// 2_Calling the function Example
arr = [1, 6, 3, 0, 5, 7];
condition = arr[i] > 3;
console.log(filterArray(arr, condition)); // prints [6,5,7]

// Mathematical Functions
//  a function to calculate the factorial of a given number.
// 1_Defining the function
// Handle edge cases: negative numbers and 0/1
function calculateFactorial(num) {
  // Handle edge cases: negative numbers and 0/1
  if (num < 0) {
    return "Factorial is not defined for negative numbers.";
  } else if (num === 0 || num === 1) {
    return 1; // Factorial of 0 and 1 is 1
  } else {
    // Calculate factorial iteratively
    let result = 1;
    for (let i = 2; i <= num; i++) {
      result *= i;
    }
    return result;
  }
}

// 2_Calling the function Example
console.log(calculateFactorial(5)); // Output: 120
console.log(calculateFactorial(0)); // Output: 1
console.log(calculateFactorial(-3)); // Output: Factorial is not defined for negative numbers.

//a function to check if a number is prime or not
// 1_Defining the function
function isPrime(num) {
  // Numbers less than or equal to 1 are not prime
  if (num <= 1) {
    return false;
  }
  // 2 is the only even prime number
  if (num === 2) {
    return true;
  }
  // If the number is even and greater than 2, it's not prime
  if (num % 2 === 0) {
    return false;
  }
  // Check for divisibility by odd numbers from 3 up to the square root of the number
  // We only need to check up to the square root because if a number has a divisor greater than its square root,
  // it must also have a divisor smaller than its square root.
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) {
      return false; // Found a divisor, so it's not prime
    }
  }
  return true; // No divisors found, so it's prime
}
// Examples of usage:
console.log(isPrime(7)); // true
console.log(isPrime(2)); // true
console.log(isPrime(1)); // false
console.log(isPrime(100)); // false

//  a function to generate the Fibonacci sequence up to a given number of terms
// 1_Defining the function
function generateFibonacciSequence(numTerms) {
  // Handle edge cases for 0, 1, or 2 terms
  if ((numTerms = 0)) {
    return [];
  } else if (numTerms === 1) {
    return [0];
  } else if (numTerms === 2) {
    return [0, 1];
  }
  // Initialize the sequence with the first two terms
  let fibSequence = [0, 1];
  // Generate the remaining terms using a loop
  for (let i = 2; i < numTerms; i++) {
    const nextFib = fibSequence[i - 1] + fibSequence[i - 2];
    fibSequence.push(nextFib);
  }
  return fibSequence;
}

// 2_Calling the function
console.log(generateFibonacciSequence(5)); // prints [0, 1, 1, 2, 3]
console.log(generateFibonacciSequence(10)); // prints [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
console.log(generateFibonacciSequence(1)); // prints [0]
console.log(generateFibonacciSequence(0)); // prints []
