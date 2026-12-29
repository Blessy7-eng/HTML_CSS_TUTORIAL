function getInput() {
  return document.getElementById("inputpara").value;
}

function showResult(value) {
  document.getElementById("result").textContent = value;
}

function runOperation(operation) {
  const str = getInput();

  if (str.length === 0) {
    showResult("Please enter a string first.");
    return;
  }

  let result = "";

  switch (operation) {
    case "vowels": {
      let count = 0;
      const vowels = "aeiouAEIOU";
      for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) count++;
      }
      result = "Number of vowels: " + count;
      break;
    }

    case "palindrome": {
      let reversed = "";
      for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
      }
      result = str === reversed ? "Yes, it is a palindrome." : "No, it is not a palindrome.";
      break;
    }

    case "firstWord": {
      let firstWord = "";
      for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") break;
        firstWord += str[i];
      }
      result = "First word: " + firstWord;
      break;
    }

    case "hyphens": {
      let output = "";
      for (let i = 0; i < str.length; i++) {
        output += str[i] === " " ? "-" : str[i];
      }
      result = output;
      break;
    }

    case "split": {
      const words = str.trim().split(/\s+/);
      result = JSON.stringify(words);
      break;
    }

    case "titleCase": {
      let output = "";
      let capitalizeNext = true;
      for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
          output += " ";
          capitalizeNext = true;
        } else if (capitalizeNext) {
          output += str[i].toUpperCase();
          capitalizeNext = false;
        } else {
          output += str[i];
        }
      }
      result = output;
      break;
    }

    case "reverse": {
      let reversed = "";
      for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
      }
      result = reversed;
      break;
    }

    case "character": {
      const character = prompt("Enter the character you want to count:");
      if (character === null) return;
      if (character.length !== 1) {
        showResult("Please enter exactly one character.");
        return;
      }
      let count = 0;
      for (let i = 0; i < str.length; i++) {
        if (str[i] === character) count++;
      }
      result = `The character '${character}' occurs ${count} time(s).`;
      break;
    }

    case "alphanumeric": {
      let output = "";
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") || (ch >= "0" && ch <= "9")) {
          output += ch;
        }
      }
      result = output;
      break;
    }

    case "sameEnds":
      result = str[0] === str[str.length - 1]
        ? "Yes, the first and last characters are the same."
        : "No, the first and last characters are different.";
      break;

    case "capitalize":
      result = str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
      break;

    case "lowercase":
      result = str.toLowerCase();
      break;

    default:
      result = "Unknown operation.";
  }

  showResult(result);
}

function clearAll() {
  document.getElementById("inputpara").value = "";
  showResult("Your result will appear here.");
}
