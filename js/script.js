const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Vegetarian';
const DETAILS_URL = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i=';

const recipeContainer = document.getElementById('recipe-container');

async function fetchHealthyRecipes() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        let allMeals = data.meals;

        allMeals.sort(() => Math.random() - 0.5);

        const selectedMeals = allMeals.slice(0, 3);

        recipeContainer.innerHTML = '';

        for (let meal of selectedMeals) {
            const detailResponse = await fetch(`${DETAILS_URL}${meal.idMeal}`);
            const detailData = await detailResponse.json();
            const mealInfo = detailData.meals[0];

            createRecipeCard(mealInfo);
        }
    } catch (error) {
        recipeContainer.innerHTML = '<p class="loading">Erro na sincronização com o banco de dados.</p>';
        console.error("Falha na API:", error);
    }
}

function createRecipeCard(meal) {
    let ingredientsHTML = '';
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        
        if (ingredient && ingredient.trim() !== "") {
            ingredientsHTML += `<li>${measure} ${ingredient}</li>`;
        }
    }

    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <div class="recipe-content">
            <span class="recipe-origin">${meal.strArea} | ${meal.strCategory}</span>
            <h2>${meal.strMeal}</h2>
            
            <h3>Ingredientes necessários:</h3>
            <ul class="ingredients-list">
                ${ingredientsHTML}
            </ul>

            <button class="btn-prep">Acessar Preparo</button>
            
            <div class="instructions">
                <h3>Passo a Passo:</h3>
                <p>${meal.strInstructions}</p>
            </div>
        </div>
    `;

    const button = card.querySelector('.btn-prep');
    const details = card.querySelector('.instructions');

    button.addEventListener('click', () => {
        const isOpen = details.classList.toggle('show');
        button.textContent = isOpen ? 'Fechar Preparo' : 'Acessar Preparo';
        
        if (isOpen) {
            button.style.boxShadow = '0 0 20px #00ff41';
        } else {
            button.style.boxShadow = 'none';
        }
    });

    recipeContainer.appendChild(card);
}

fetchHealthyRecipes();