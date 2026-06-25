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
const recipeForm = document.querySelector("#recipeForm");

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
            <br/>
            <button class="deleteButton" data-singleRecipeId=${singleRecipe.id}>Delete</button>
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

const createRecipe = async (newRecipe) => {
  try {
    const response = await fetch(
      "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2605-ftb-et-web-ft/recipes",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newRecipe),
      },
    );
    const { data } = await response.json();
    console.log(data);
    recipes.push(data);
  } catch (error) {
    console.log(error);
  }
};

recipeForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(recipeForm);
  const newRecipe = {
    name: formData.get("rName"),
    imageUrl: formData.get("imgURL"),
    description: formData.get("description"),
  };
  //console.log(newRecipe);

  await createRecipe(newRecipe);
  //await fetchRecipes()

  render();
});

const deleteRecipe = async (recipeId) => {
  try {
    await fetch(
      `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2605-ftb-et-web-ft/recipes/${recipeId}`,
      {
        method: "DELETE",
      },
    );
    recipes = recipes.filter((recipe) => {
      return recipe.id !== recipeId * 1;
    });
    singleRecipe = null;
  } catch (error) {
    console.log(error);
  }
};

singleRecDiv.addEventListener("click", async (event) => {
  if (event.target.classList.contains("deleteButton")) {
    //console.log(event.target.dataset.singlerecipeid);
    await deleteRecipe(event.target.dataset.singlerecipeid);
    render();
  }
});

const init = async () => {
  await fetchRecipes();
  render();
};

init();
