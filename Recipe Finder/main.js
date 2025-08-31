
let userInput = document.querySelector('.user-input');

let searchButton = document.querySelector('.search-image');
let grid = document.querySelector('.foods-box');

let foodImages = document.querySelector('.image');
let foodNames = document.querySelector('.food-name');

let closeButton = document.querySelector('.close-button');
let insBox = document.querySelector('.instructions-box');
let insFood = document.querySelector('.food-text');
let insIns = document.querySelector('.steps-text');
let insCat = document.querySelector('.category');
let insImg = document.querySelector('.small-img');
insBox.style.display = 'none';

grid.style.display = 'none';

async function getRecipe() {
    try {
        let input = userInput.value.trim();
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${input}`);
        if (!response.ok) {
            throw new Error(`Occured: ${response.status}`);
        } else if (input === '') {
            return 0;
        }
        grid.style.display = 'grid';
        const data = await response.json();
        console.log(data);

        for (let i = 0; i < data.meals.length; i++) {
            let foodBox = document.createElement('div');
            foodBox.classList.add('food');

            let foodImages = document.createElement('img');
            foodImages.classList.add('image');

            let getButton = document.createElement('button');
            getButton.classList.add('get-recipe-btn');
            getButton.textContent = 'Get Recipe';

            let foodNames = document.createElement('p');
            foodNames.classList.add('food-name');
            let foodImage = data.meals[i].strMealThumb;
            let foodName = data.meals[i].strMeal;
            let foodId = data.meals[i].idMeal;
            
            foodImages.src = `${foodImage}`;
            foodNames.textContent = `${foodName}`;

            grid.appendChild(foodBox);
            foodBox.appendChild(foodImages);
            foodBox.appendChild(foodNames);
            foodBox.appendChild(getButton);

            getButton.addEventListener('click', async function() {
                try {
                    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${foodId}`);
                    if (!res.ok) {
                        throw new Error(`Occured: ${res.status}`)
                    } 
                    const details = await res.json();
                    console.log(details);

                    insBox.style.display = 'flex';
                    let naming = details.meals[0].strMeal;
                    let smallImg = details.meals[0].strMealThumb;
                    let foodInstr = details.meals[0].strInstructions;
                    let strCat = details.meals[0].strCategory;

                    insFood.textContent = `${naming}`;
                    insIns.textContent = `${foodInstr}`;
                    insImg.src = `${smallImg}`;
                    insCat.textContent = `${strCat}`;
                    document.body.appendChild(insBox);
                    
                    closeButton.addEventListener('click', function() {
                        document.body.removeChild(insBox);
                    })
                } catch (err) {
                    console.error(`Fetching details failed:`, err);
                }
            })
        }
    } catch (error) {
        console.error('Error fetching data: ', error);
    }
}
searchButton.addEventListener('click', function() {
    grid.innerHTML = '';
    getRecipe();
});
    
   
    
