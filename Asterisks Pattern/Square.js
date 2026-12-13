function printSquare(n) {
  if (n <= 0) return;

  for (let i = 0; i < n; i++) {
    console.log("* ".repeat(n));
  }
}

printSquare(5);