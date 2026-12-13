let nInput = prompt("How many numbers?");
let n = parseInt(nInput, 10);

if (isNaN(n) || n <= 0) {
    console.log("Please enter a positive integer for the count.");
} else {
    let numInput = prompt(`Enter the numbers (${n} numbers separated by spaces or commas):`);

    if (!numInput) {
        console.log("No numbers entered.");
    } else {
        const values = numInput.trim().split(/[\s,]+/).map(Number);

        if (values.length !== n || values.some(isNaN)) {
            console.log(`Please enter exactly ${n} valid numbers.`);
        } else {
            let sum = 0;
            for (let i = 0; i < values.length; i++) {
                sum += values[i];
            }

            let average = sum / n;

            console.log(`Sum: ${sum}`);
            console.log(`Average: ${average}`);
        }
    }
}