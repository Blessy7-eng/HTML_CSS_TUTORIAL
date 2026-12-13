function printRightTriangle(n) {
  if (n <= 0) return;

  for (let i = 1; i <= n; i++) {
    console.log("* ".repeat(i));
  }
}

printRightTriangle(5);