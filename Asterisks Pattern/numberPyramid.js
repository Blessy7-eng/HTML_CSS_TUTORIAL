function printNumberPyramid(n) {
  if (n <= 0) return;

  for (let i = 1; i <= n; i++) {
    const spaces = " ".repeat(n - i);
    const digits = String(i).repeat(2 * i - 1);
    console.log(spaces + digits);
  }
}

printNumberPyramid(4);