let input = prompt("Enter a year:");
let year = parseInt(input, 10);

if (isNaN(year)) {
    console.log("Please enter a valid year.");
} else {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        console.log(`${year} is a leap year`);
    } else {
        console.log(`${year} is not a leap year`);
    }
}