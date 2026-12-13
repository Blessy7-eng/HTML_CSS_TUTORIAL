let input = prompt("Enter a non-negative integer:");
let num = parseInt(input, 10);

if (isNaN(num) || num < 0) {
    console.log("Please enter a valid non-negative integer.");
} else {
    let digits = String(num).length;
    let temp = num;
    let sum = 0;

    while (temp > 0) {
        let digit = temp % 10;
        sum += Math.pow(digit, digits); 
        temp = Math.floor(temp / 10);
    }

    if (sum === num) {
        console.log(`${num} is an Armstrong number`);
    } else {
        console.log(`${num} is not an Armstrong number`);
    }
}