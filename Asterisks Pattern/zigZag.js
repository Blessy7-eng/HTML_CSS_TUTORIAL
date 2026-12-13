
function printZigZag(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < 3 * n; j++) {
            if ((i + j) % (2 * n - 2) == 0 || 
                (i - j) % (2 * n - 2) == 0) {
                row += "*";
            } else {
                row += " ";
            }
        }

        console.log(row);
    }
}

printZigZag(5);