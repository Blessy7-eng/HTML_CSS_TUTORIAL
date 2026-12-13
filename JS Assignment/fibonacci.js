let input = prompt("How many terms?");
let n = parseInt(input, 10);

if (isNaN(n) || n <= 0) {
    console.log("Please enter a positive integer.");
} else {
    let fib = [];
    let a = 0, b = 1;

    for (let i = 1; i <= n; i++) {
        fib.push(a);
        let next = a + b;
        a = b;
        b = next;
    }

    console.log(`Fibonacci sequence: ${fib.join(", ")}`);
}