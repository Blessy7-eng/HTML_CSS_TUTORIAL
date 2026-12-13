let str = prompt("Enter a string:");

if (!str || str.trim() === "") {
    console.log("Please enter a valid string.");
} else {
    let cleaned = str.trim().toLowerCase();
    let reversed = "";

    for (let i = cleaned.length - 1; i >= 0; i--) {
        reversed += cleaned[i];
    }

    if (cleaned === reversed) {
        console.log(`${str} is palindrome`);
    } else {
        console.log(`${str} is not palindrome`);
    }
}