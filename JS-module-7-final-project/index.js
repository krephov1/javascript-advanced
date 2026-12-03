"use strict";
const prompt = require("prompt-sync")();
const cakeRecipes = require("./cake-recipes.json");
let savedRecipes = [];

// Part 1 - Functions

function getAllAuthors(recipes) {
  const authors = [];

  recipes.forEach((recipe) => {
    if (!authors.includes(recipe.Author)) {
      authors.push(recipe.Author);
    }
  });

  return authors;
}

function printRecipes(recipes) {
  if (recipes.length === 0) {
    console.log("No recipes found.");
    return;
  }

  recipes.forEach(({ Name }) => {
    console.log(Name);
  });
}

function getRecipesByAuthor(recipes, author) {
  return recipes.filter((recipe) => recipe.Author === author);
}

function getRecipesByIngredient(recipes, ingredient) {
  return recipes.filter((recipe) =>
    recipe.Ingredients.some((item) => item === ingredient),
  );
}

function getRecipeByName(recipes, name) {
  return recipes.find((recipe) => recipe.Name.includes(name));
}

function getAllIngredients(recipes) {
  return recipes.reduce((allIngredients, recipe) => {
    return allIngredients.concat(recipe.Ingredients);
  }, []);
}

// Part 1 - Testing

console.log("ALL AUTHORS:");
console.log(getAllAuthors(cakeRecipes));

console.log("\nRECIPES BY AUTHOR:");
const maryRecipes = getRecipesByAuthor(cakeRecipes, "Mary Cadogan");
printRecipes(maryRecipes);

console.log("\nRECIPES BY INGREDIENT:");
const sugarRecipes = getRecipesByIngredient(cakeRecipes, "140g caster sugar");
printRecipes(sugarRecipes);

console.log("\nRECIPE BY NAME:");
console.log(getRecipeByName(cakeRecipes, "Christmas cake"));

console.log("\nALL INGREDIENTS:");
console.log(getAllIngredients(maryRecipes));

// Part 2 - Menu

const displayMenu = () => {
  console.log("\nRecipe Management System Menu:");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe names by Author");
  console.log("3. Show Recipe names by Ingredient");
  console.log("4. Get Recipe by Name");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");

  const choice = prompt("Enter a number (1-5) or 0 to exit: ");
  return parseInt(choice);
};

let choice;

do {
  choice = displayMenu();

  switch (choice) {
    case 1: {
      const authors = getAllAuthors(cakeRecipes);
      console.log(authors);
      break;
    }

    case 2: {
      const author = prompt("Enter author name: ");
      const recipes = getRecipesByAuthor(cakeRecipes, author);
      printRecipes(recipes);
      break;
    }

    case 3: {
      const ingredient = prompt("Enter ingredient: ");
      const recipes = getRecipesByIngredient(cakeRecipes, ingredient);
      printRecipes(recipes);
      break;
    }

    case 4: {
      const name = prompt("Enter recipe name: ");
      const recipe = getRecipeByName(cakeRecipes, name);

      if (recipe) {
        console.log(recipe);

        const save = prompt("Save this recipe? (yes/no): ");

        if (save && save.toLowerCase() === "yes") {
          savedRecipes.push(recipe);
          console.log("Recipe saved!");
        }
      } else {
        console.log("Recipe not found.");
      }

      break;
    }

    case 5: {
      if (savedRecipes.length === 0) {
        console.log("No saved recipes found.");
      } else {
        const ingredients = getAllIngredients(savedRecipes);
        console.log(ingredients);
      }

      break;
    }

    case 0:
      console.log("Exiting...");
      break;

    default:
      console.log("Invalid input. Please enter a number between 0 and 5.");
  }
} while (choice !== 0);
