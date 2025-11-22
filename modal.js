// modal.js — popup card style for quick recipe
function openRecipe(soup) {
  if (!soup) return;

  // Build popup card content
  var cardHtml = `
    <div class="card shadow p-3" style="border-radius: 15px;">
      <img src="${soup.image}" class="card-img-top" alt="${soup.name}">
      <div class="card-body">
        <h5 class="card-title text-success">${soup.name}</h5>
        <p><strong>Vitamins:</strong> ${soup.vitamins} | <strong>Calories:</strong> ${soup.calories}</p>
        <h6>Benefits</h6>
        <ul>${soup.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
        <h6>Quick Recipe</h6>
        <ol>${soup.recipe.map(step => `<li>${step}</li>`).join('')}</ol>
      </div>
    </div>
  `;

  // Insert into modal body
  document.getElementById("recipeContent").innerHTML = cardHtml;
  document.getElementById("recipeModalLabel").textContent = "Recipe Card";

  // Show modal
  var modal = new bootstrap.Modal(document.getElementById("recipeModal"));
  modal.show();
}
