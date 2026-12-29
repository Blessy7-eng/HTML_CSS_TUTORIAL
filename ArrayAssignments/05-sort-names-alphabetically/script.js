let names = [];

const nameInput = document.getElementById("nameInput");
const addNameBtn = document.getElementById("addNameBtn");
const sortBtn = document.getElementById("sortBtn");
const resetBtn = document.getElementById("resetBtn");
const namesOutput = document.getElementById("namesOutput");

function renderNames() {
  namesOutput.textContent = names.join(", ");
}

addNameBtn.addEventListener("click", () => {
  const val = nameInput.value.trim();
  if (!val) return;
  names.push(val);
  nameInput.value = "";
  nameInput.focus();
  renderNames();
});

sortBtn.addEventListener("click", () => {
  names.sort((a, b) => a.localeCompare(b));
  renderNames();
});

resetBtn.addEventListener("click", () => {
  names = [];
  nameInput.value = "";
  renderNames();
});
