let evenSum = 0;
let oddSum = 0;

for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        evenSum += i;
    } else {
        oddSum += i;
    }
}

console.log(`Sum of even numbers (1 to 100): ${evenSum}`);
console.log(`Sum of odd numbers (1 to 100): ${oddSum}`);