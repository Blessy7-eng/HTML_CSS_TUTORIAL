let numbers = [];

const numberInput = document.getElementById("numberInput");
const addBtn = document.getElementById("addBtn");
const showEvenBtn = document.getElementById("showEvenBtn");
const showOddBtn = document.getElementById("showOddBtn");
const clearBtn = document.getElementById("clearBtn");
const errorMsg = document.getElementById("errorMsg");

const originalList = document.getElementById("originalList");
const evenList = document.getElementById("evenList");
const oddList = document.getElementById("oddList");

function renderChips(container, arr) {
  container.innerHTML = "";
  arr.forEach((n) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = n;
    container.appendChild(chip);
  });
}

addBtn.addEventListener("click", () => {
  const raw = numberInput.value.trim();
  if (!/^-?\d+$/.test(raw)) {
    errorMsg.textContent = "Please enter a valid whole number";
    return;
  }
  errorMsg.textContent = "";
  numbers.push(Number(raw));
  numberInput.value = "";
  renderChips(originalList, numbers);
});

showEvenBtn.addEventListener("click", () => {
  const evens = numbers.filter((n) => n % 2 === 0);
  renderChips(evenList, evens);
});

showOddBtn.addEventListener("click", () => {
  const odds = numbers.filter((n) => n % 2 !== 0);
  renderChips(oddList, odds);
});

clearBtn.addEventListener("click", () => {
  numbers = [];
  errorMsg.textContent = "";
  numberInput.value = "";
  renderChips(originalList, []);
  renderChips(evenList, []);
  renderChips(oddList, []);
});
