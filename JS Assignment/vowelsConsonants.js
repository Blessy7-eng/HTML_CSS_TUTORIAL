let str = prompt("Enter a string:");

if (!str || str.trim() === "") {
    console.log("Please enter a valid string.");
} else {
    let vowels = 0;
    let consonants = 0;
    const vowelList = "aeiou";

    for (let ch of str.toLowerCase()) {
        if (ch >= "a" && ch <= "z") {
            if (vowelList.includes(ch)) {
                vowels++;
            } else {
                consonants++;
            }
        }
    }

    console.log(`Vowels: ${vowels}`);
    console.log(`Consonants: ${consonants}`);
}