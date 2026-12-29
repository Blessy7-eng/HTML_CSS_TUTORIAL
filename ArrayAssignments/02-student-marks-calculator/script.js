let marks = [];

const markInput = document.getElementById("markInput");
const addMarkBtn = document.getElementById("addMarkBtn");
const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");

const totalMarksEl = document.getElementById("totalMarks");
const averageMarksEl = document.getElementById("averageMarks");
const highestMarkEl = document.getElementById("highestMark");
const lowestMarkEl = document.getElementById("lowestMark");

addMarkBtn.addEventListener("click", () => {
  const val = Number(markInput.value);
  if (markInput.value === "" || Number.isNaN(val)) return;
  marks.push(val);
  markInput.value = "";
  markInput.focus();
});

calculateBtn.addEventListener("click", () => {
  if (marks.length === 0) return;

  const total = marks.reduce((sum, m) => sum + m, 0);
  const avg = (total / marks.length).toFixed(2);
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);

  totalMarksEl.textContent = total;
  averageMarksEl.textContent = avg;
  highestMarkEl.textContent = highest;
  lowestMarkEl.textContent = lowest;
});

resetBtn.addEventListener("click", () => {
  marks = [];
  markInput.value = "";
  totalMarksEl.textContent = "-";
  averageMarksEl.textContent = "-";
  highestMarkEl.textContent = "-";
  lowestMarkEl.textContent = "-";
});
