let input = prompt("Enter an integer:");
let num = parseInt(input, 10);

if (isNaN(num)) {
    console.log("Please enter a valid number.");
} else {
    let sign = num < 0 ? -1 : 1;
    let temp = Math.abs(num);
    let reversed = 0;

    while (temp > 0) {
        let digit = temp % 10;              
        reversed = reversed * 10 + digit;   
        temp = Math.floor(temp / 10);       
    }

    reversed *= sign;
    console.log(`Reversed number: ${reversed}`);
}