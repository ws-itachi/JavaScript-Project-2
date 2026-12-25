function reverseString(str) {
  return str.split("").reverse().join("");
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function findMax(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) max = numbers[i];
  }
  return max;
}

function findMin(numbers) {
  let min = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) min = numbers[i];
  }
  return min;
}

function sumArray(numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}

function filterArray(array, condition) {
  return array.filter(condition);
}

function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(terms) {
  const sequence = [];
  let a = 0;
  let b = 1;
  for (let i = 0; i < terms; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}

console.log(reverseString("hello"));
console.log(countCharacters("hello world"));
console.log(capitalizeWords("javascript is fun"));

console.log(findMax([3, 9, 1, 7]));
console.log(findMin([3, 9, 1, 7]));
console.log(sumArray([1, 2, 3, 4]));
console.log(filterArray([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0));

console.log(factorial(5));
console.log(isPrime(7), isPrime(10));
console.log(fibonacci(8));
