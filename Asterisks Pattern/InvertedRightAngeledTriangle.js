function printInvertedTriangle(n) {
  if (n <= 0) return;

  for (let i = n; i >= 1; i--) {
    console.log("* ".repeat(i));
  }
}

printInvertedTriangle(5);