


// scripts.js

// Elements

const soupCards = document.getElementById("soupCards");
const searchInput = document.getElementById("searchInput");
const resetSearch = document.getElementById("resetSearch");
const recipeContent = document.getElementById("recipeContent");
const recipeModalLabel = document.getElementById("recipeModalLabel");

// Fetch soups.json
async function loadSoups() {
  try {
    const response = await fetch("soups.json");
    const data = await response.json();
    displaySoups(data.soups);
  } catch (error) {
    console.error("Error loading soups.json:", error);
    soupCards.innerHTML = `<p class="text-danger text-center">Failed to load soups data.</p>`;
  }
}

// Display cards
function displaySoups(soups) {
  soupCards.innerHTML = "";

  if (soups.length === 0) {
    soupCards.innerHTML = `<p class="text-muted text-center">No soups found.</p>`;
    return;
  }

  soups.forEach((soup) => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3";

    col.innerHTML = `
      <div class="card h-100">
        <img src="${soup.image}" class="card-img-top" alt="${soup.name}" />
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${soup.name}</h3>
          <p class="meta"><span><strong>Vitamins:</strong> ${soup.vitamins}</span>
          <span><strong>Calories:</strong> ${soup.calories}</span>
          </p>
          
          <ul>
            ${soup.benefits.map((b) => `<li><i class="fa-solid fa-circle-check"></i> ${b}</li>`).join("")}
          </ul>
          <button class="btn btn-success mt-auto" data-id="${soup.id}">
            Quick Recipe
          </button>
        </div>
      </div>
    `;

    soupCards.appendChild(col);
  });

  // Attach recipe button events
  document.querySelectorAll(".btn-success").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      const soup = soups.find((s) => s.id == id);
      if (soup) showRecipe(soup);
    });
  });
}

// Show recipe in modal
function showRecipe(soup) {
  recipeModalLabel.textContent = soup.name;
  recipeContent.innerHTML = `
    <h6>Quick Recipe:</h6>
    <ul>
      ${soup.recipe.map((step) => `<li> <i class="fa-solid fa-circle-check"></i> ${step}</li>`).join("")}
    </ul>
  `;

  const recipeModal = new bootstrap.Modal(
    document.getElementById("recipeModal")
  );
  recipeModal.show();
}

// Search functionality
searchInput.addEventListener("input", async () => {
  const query = searchInput.value.toLowerCase();
  try {
    const response = await fetch("soups.json");
    const data = await response.json();
    const filtered = data.soups.filter((soup) =>
      soup.name.toLowerCase().includes(query)
    );
    displaySoups(filtered);
  } catch (error) {
    console.error(error);
  }
});

// Reset search
resetSearch.addEventListener("click", () => {
  searchInput.value = "";
  loadSoups();
});

// Initial load
loadSoups();

// ----------modal----------

// script.js - handles modal population and filtering
document.addEventListener('DOMContentLoaded', function(){
  // Populate modal when View Recipe clicked
  document.querySelectorAll('.view-recipe').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const t = e.currentTarget.dataset.title || '';
      const d = e.currentTarget.dataset.desc || '';
      const i = e.currentTarget.dataset.instr || '';
      document.getElementById('modalTitle').textContent = t;
      document.getElementById('modalDesc').textContent = d;
      document.getElementById('modalInstr').textContent = i;
    });
  });

  // Filtering buttons
  const allBtn = document.getElementById('allBtn');
  const vegBtn = document.getElementById('vegBtn');
  const detoxBtn = document.getElementById('detoxBtn');
  const cards = Array.from(document.querySelectorAll('#cardsContainer [data-type]'));

  function setActive(btn){ document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); }

  allBtn.addEventListener('click', ()=>{ setActive(allBtn); cards.forEach(c=>c.parentElement.style.display=''); });
  vegBtn.addEventListener('click', ()=>{ setActive(vegBtn); cards.forEach(c=> c.parentElement.style.display = c.dataset.type === 'vegetarian' ? '' : 'none'); });
  detoxBtn.addEventListener('click', ()=>{ setActive(detoxBtn); cards.forEach(c=> c.parentElement.style.display = c.dataset.type === 'detox' ? '' : 'none'); });
});
