const readline = require("readline");

function generatePyramid(rows) {
    for (let i = 1; i <= rows; i++) {
        let line = "";

        // Add spaces
        for (let space = 1; space <= rows - i; space++) {
            line += " ";
        }

        // Increasing numbers
        for (let num = 1; num <= i; num++) {
            line += num;
        }

        // Decreasing numbers
        for (let num = i - 1; num >= 1; num--) {
            line += num;
        }

        console.log(line);
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the number of rows: ", (input) => {
    let rows = parseInt(input, 10);

    if (isNaN(rows) || rows < 1) {
        console.log("Please enter a positive integer.");
    } else {
        generatePyramid(rows);
    }

    rl.close();
});