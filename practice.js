// 1. Print numbers from 1 to 10
 for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Sum of numbers in an array
function getSum(numbers) {
  let total = 0;
  for (let n of numbers) {
    total += n;
  }
  return total;
}
console.log(getSum([1, 2, 3, 4, 5]));

// 3. Find the largest number in an array
function findLargest(numbers) {
  let largest = numbers[0];
  for (let n of numbers) {
    if (n > largest) {
      largest = n;
    }
  }
  return largest;
}
console.log(findLargest([10, 25, 8, 99, 45]));

// 4. Check if a number is even or odd
function evenOrOdd(n) {
  if (n % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log(evenOrOdd(7));

// 5. Reverse a string
function reverseString(str) {
  let reversed = "";
  for (let char of str) {
    reversed = char + reversed;
  }
  return reversed;
}
console.log(reverseString("hello"));

// 6. Merge two arrays
const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b];
console.log(merged);

// 7. Get even numbers from an array
const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens);

// 8. Template literals
const name = "Alice";
const msg = `Hello ${name}, welcome!`;
console.log(msg);

// 9. Arrow function
const greet = name => `Hello, ${name}`;
console.log(greet("John"));
