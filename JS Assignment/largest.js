let a = parseFloat(prompt("Enter the first number:"));
let b = parseFloat(prompt("Enter the second number:"));
let c = parseFloat(prompt("Enter the third number:"));

if (isNaN(a) || isNaN(b) || isNaN(c)) {
    console.log("Please enter valid numbers.");
} else {
    let largest;

    if (a >= b && a >= c) {
        largest = a;
    } else if (b >= a && b >= c) {
        largest = b;
    } else {
        largest = c;
    }

    console.log(`The largest number is: ${largest}`);
}