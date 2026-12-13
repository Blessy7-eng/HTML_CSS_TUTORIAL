let input = prompt("Enter a number : ");
let num = parseInt(input);

let temp = Math.abs(num);
let sum = 0;
do {
    let digit = temp % 10;
    sum += digit;
    temp = Math.floor(temp / 10);
} while (temp > 0);

console.log("The sum of digits of " + num + " is: " + sum);