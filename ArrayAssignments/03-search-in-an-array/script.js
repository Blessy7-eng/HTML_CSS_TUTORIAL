const items = ["Audi", "BMW", "Mercedes", "Toyota", "Honda", "Ford", "Hyundai", "Kia"];

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultEl = document.getElementById("result");

function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    resultEl.textContent = "No matches found";
    return;
  }

  const match = items.find((item) => item.toLowerCase() === query);
  if (match) {
    resultEl.innerHTML = `<span class="highlight">${match}</span>`;
  } else {
    resultEl.textContent = "No matches found";
  }
}

searchBtn.addEventListener("click", performSearch);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") performSearch();
});
