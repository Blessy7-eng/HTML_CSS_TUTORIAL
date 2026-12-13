function printPascalsTriangle(n) {
  if (n <= 0) return;

  const triangle = [];

  for (let r = 0; r < n; r++) {
    const row = new Array(r + 1).fill(1);
    for (let c = 1; c < r; c++) {
      row[c] = triangle[r - 1][c - 1] + triangle[r - 1][c];
    }
    triangle.push(row);

    const spaces = " ".repeat(n - r - 1);
    console.log(spaces + row.join(" "));
  }
}

// Example: n = 5
printPascalsTriangle(5);