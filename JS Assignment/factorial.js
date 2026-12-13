let input = prompt("Enter a number:");
let num = parseInt(input, 10);

if (isNaN(num) || num < 0) {
    console.log("Please enter a valid non-negative integer.");
} else {
    let factorial = 1;
    let i = num;

    while (i > 1) {
        factorial *= i;
        i--;
    }

    console.log(`Factorial of ${num} is: ${factorial}`);
}