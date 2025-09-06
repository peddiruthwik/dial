const dishItems = document.querySelectorAll('.dish-item');
const modal = document.getElementById('dish-modal');
const closeButton = document.querySelector('.close-button');
const ingredientList = document.getElementById('modal-ingredient-list');
const addToCartButton = document.getElementById('modal-add-to-cart');

dishItems.forEach(dishItem => {
  dishItem.addEventListener('click', () => {
    openModal(dishItem);
  });
});

function openModal(dishItem) {
  document.getElementById('modal-dish-name').textContent = dishItem.dataset.dishName;
  document.getElementById('modal-dish-image').src = dishItem.dataset.dishImage;
  document.getElementById('modal-dish-description').textContent = dishItem.dataset.dishDescription;
  ingredientList.innerHTML = ''; // Clear previous ingredients
  const ingredients = dishItem.dataset.dishIngredients.split(',');
  ingredients.forEach(ingredient => {
    const ingredientDiv = document.createElement('div');
    ingredientDiv.classList.add('ingredient-item');
    ingredientDiv.innerHTML = `
      <label>
        <input type="checkbox" value="${ingredient.trim()}">
        <img src="${ingredient.trim()}" alt="${ingredient.trim().replace('.jpg', '')}">
      </label>
    `;
    ingredientList.appendChild(ingredientDiv);
  });
  modal.style.display = 'block';
}

addToCartButton.addEventListener('click', () => {
  const selectedIngredients = [];
  const checkboxes = document.querySelectorAll('#modal-ingredient-list input[type="checkbox"]:checked');
  checkboxes.forEach(checkbox => {
    selectedIngredients.push(checkbox.value);
  });
  console.log('Selected Ingredients:', selectedIngredients);
  // Here, you would implement the logic to add the selected ingredients to the cart.
});

closeButton.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});
