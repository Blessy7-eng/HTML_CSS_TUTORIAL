let input = prompt("Enter a non-zero integer:");
let num = parseInt(input, 10);

if (isNaN(num) || num === 0) {
    console.log("Please enter a valid non-zero integer.");
} else {
    let target = Math.abs(num); // Handle negative numbers cleanly
    let divisors = [];

    for (let i = 1; i <= target; i++) {
        if (target % i === 0) {
            divisors.push(i);
        }
    }

    console.log(`Divisors of ${num}: ${divisors.join(", ")}`);
}