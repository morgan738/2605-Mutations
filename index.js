//this is our state
/* const recipes = [
  {
    name: "bbq ribs",
  },
  {
    name: "pasta alfredo",
  },
  {
    name: "potstickers",
  },
]; */

/* const recipeList = document.querySelector("#recipeList");

const render = () => {
  const html = recipes.map((recipe) => {
    return `<h2>${recipe.name}</h2>`;
  });
  recipeList.innerHTML = html.join("");
};
render(); */
///////////////////////////////////////////////

//this is our state
let recipes = [];
let singleRecipe = null;
const recipeList = document.querySelector("#recipeList");
const singleRecDiv = document.querySelector("#singleRec");

const render = () => {
  const html = recipes.map((recipe) => {
    return `<h2 class="rName" data-recipeId=${recipe.id}>${recipe.name}</h2>`;
  });
  recipeList.innerHTML = html.join("");

  if (!singleRecipe) {
    singleRecDiv.innerHTML = "Please select a recipe to view its details";
  } else {
    singleRecDiv.innerHTML = `
        <div>
            <h2>${singleRecipe.name}</h2>
            <p>
                ${singleRecipe.description}
            </p>
            <img src=${singleRecipe.imageUrl}/>
        </div>
      `;
  }
};

const fetchRecipes = async () => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2605-ftb-et-web-ft/recipes",
    );
    const { data } = await response.json();
    recipes = data;
  } catch (error) {
    console.log(error);
  }
};

recipeList.addEventListener("click", async (event) => {
  if (event.target.classList.contains("rName")) {
    //console.log(event.target.dataset.recipeid);
    await fetchSingleRecipe(event.target.dataset.recipeid);
    //console.log(singleRecipe);
    render();
  }
});

const fetchSingleRecipe = async (id) => {
  try {
    const response = await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2605-ftb-et-web-ft/recipes/${id}`,
    );
    const { data } = await response.json();
    singleRecipe = data;
  } catch (error) {
    console.log(error);
  }
};

//fetchSingleRecipe(10924);

const init = async () => {
  await fetchRecipes();
  render();
};

init();
