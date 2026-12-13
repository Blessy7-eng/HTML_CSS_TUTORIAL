function printHollowSquare(n) {
  if (n <= 0) return;
  if (n === 1) {
    console.log("*");
    return;
  }

  const border = "* ".repeat(n);
  const middle = "*" + " ".repeat(n - 2) + "*";

  console.log(border);
  for (let i = 0; i < n - 2; i++) {
    console.log(middle);
  }
  console.log(border);
}

printHollowSquare(5);