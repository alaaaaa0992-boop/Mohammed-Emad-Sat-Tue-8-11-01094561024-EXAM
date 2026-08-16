export default class ApiService {
  constructor() {
    this.baseUrl = "https://www.themealdb.com/api/json/v1/1/";
    this.nutriPlanBaseUrl = "https://nutriplan-api.vercel.app/api/";
    this.usdaApiKey = "QMhh9trPa1bHxFnXw65leQbS9HB0Qf1vcN65F6tG";
  }

  async getData(endpoint) {
    var response = await fetch(this.baseUrl + endpoint);

    if (!response.ok) {
      throw new Error("Something went wrong while fetching data.");
    }

    var data = await response.json();
    return data;
  }

  async getNutriPlanData(endpoint) {
  var response = await fetch(this.nutriPlanBaseUrl + endpoint);

  if (!response.ok) {
    throw new Error("Something went wrong while fetching product data.");
  }

  var data = await response.json();
  return data;
}

getResponseArray(data, mainKey) {
  if (Array.isArray(data)) {
    return data;
  }

  if (data.results !== undefined && Array.isArray(data.results)) {
    return data.results;
  }

  if (data.result !== undefined && Array.isArray(data.result)) {
    return data.result;
  }

  if (data[mainKey] !== undefined && Array.isArray(data[mainKey])) {
    return data[mainKey];
  }

  if (data.data !== undefined && Array.isArray(data.data)) {
    return data.data;
  }

  if (
    data.data !== undefined &&
    data.data.results !== undefined &&
    Array.isArray(data.data.results)
  ) {
    return data.data.results;
  }

  if (
    data.data !== undefined &&
    data.data.products !== undefined &&
    Array.isArray(data.data.products)
  ) {
    return data.data.products;
  }

  if (
    data.data !== undefined &&
    data.data[mainKey] !== undefined &&
    Array.isArray(data.data[mainKey])
  ) {
    return data.data[mainKey];
  }

  return [];
}

getResponseObject(data, mainKey) {
  if (data[mainKey] !== undefined) {
    return data[mainKey];
  }

  if (data.data !== undefined && data.data[mainKey] !== undefined) {
    return data.data[mainKey];
  }

  if (data.data !== undefined) {
    return data.data;
  }

  return data;
}

  async getCategories() {
    var data = await this.getData("categories.php");
    return data.categories || [];
  }

  async getAreas() {
    var data = await this.getData("list.php?a=list");
    return data.meals || [];
  }

  async searchMeals(query) {
    var data = await this.getData("search.php?s=" + encodeURIComponent(query));
    var meals = data.meals || [];
    return meals.slice(0, 25);
  }

  async getMealById(id) {
    var data = await this.getData("lookup.php?i=" + id);

    if (data.meals === null) {
      return null;
    }

    return data.meals[0];
  }

  async getMealsByCategory(category) {
    var data = await this.getData("filter.php?c=" + encodeURIComponent(category));
    var meals = data.meals || [];
    meals = meals.slice(0, 20);

    return this.getFullMeals(meals);
  }

  async getMealsByArea(area) {
    var data = await this.getData("filter.php?a=" + encodeURIComponent(area));
    var meals = data.meals || [];
    meals = meals.slice(0, 20);

    return this.getFullMeals(meals);
  }

  async getFullMeals(meals) {
    var fullMeals = [];

    for (var i = 0; i < meals.length; i++) {
      var meal = await this.getMealById(meals[i].idMeal);

      if (meal !== null) {
        fullMeals.push(meal);
      }
    }

    return fullMeals;
  }

  getMealIngredients(meal) {
    var ingredients = [];

    for (var i = 1; i <= 20; i++) {
      var ingredient = meal["strIngredient" + i];
      var measure = meal["strMeasure" + i];

      if (ingredient !== null && ingredient !== undefined && ingredient.trim() !== "") {
        ingredients.push(((measure || "") + " " + ingredient).trim());
      }
    }

    return ingredients;
  }

  async analyzeNutrition(meal) {
    var requestBody = {
      recipeName: meal.strMeal,
      ingredients: this.getMealIngredients(meal)
    };

    var response = await fetch(this.nutriPlanBaseUrl + "nutrition/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.usdaApiKey
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error("Nutrition analysis failed.");
    }

    var data = await response.json();

    if (data.success !== true) {
      throw new Error("Nutrition data not found.");
    }

    return data.data;
  }

  async getProductCategories() {
  var data = await this.getNutriPlanData("products/categories");
  return this.getResponseArray(data, "categories");
}

async searchProducts(query) {
  var data = await this.getNutriPlanData(
    "products/search?q=" + encodeURIComponent(query) + "&page=1&limit=20"
  );

  return this.getResponseArray(data, "products");
}

async getProductsByCategory(category) {
  var data = await this.getNutriPlanData(
    "products/category/" + encodeURIComponent(category) + "?page=1&limit=20"
  );

  return this.getResponseArray(data, "products");
}

async getProductByBarcode(code) {
  var data = await this.getNutriPlanData(
    "products/barcode/" + encodeURIComponent(code)
  );

  return this.getResponseObject(data, "product");
}
}