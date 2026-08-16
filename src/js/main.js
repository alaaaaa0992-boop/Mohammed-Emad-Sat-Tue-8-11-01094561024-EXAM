import ApiService from "./api/apiService.js";
import AppState from "./state/appState.js";
import Components from "./ui/components.js";

class NutriPlanApp {
  constructor() {
    this.api = new ApiService();
    this.state = new AppState();
    this.components = new Components();

    this.loadingOverlay = document.getElementById("app-loading-overlay");
    this.categoriesGrid = document.getElementById("categories-grid");
    this.recipesGrid = document.getElementById("recipes-grid");
    this.recipesCount = document.getElementById("recipes-count");
    this.searchInput = document.getElementById("search-input");
    this.areaFiltersContainer = document.querySelector("#search-filters-section .overflow-x-auto");

    this.searchFiltersSection = document.getElementById("search-filters-section");
    this.mealCategoriesSection = document.getElementById("meal-categories-section");
    this.allRecipesSection = document.getElementById("all-recipes-section");
    this.mealDetailsSection = document.getElementById("meal-details");
    this.productsSection = document.getElementById("products-section");
    this.foodlogSection = document.getElementById("foodlog-section");

    this.headerTitle = document.querySelector("#header h1");
    this.headerSubtitle = document.querySelector("#header p");

    this.navLinks = document.querySelectorAll(".nav-link");
    this.currentMeals = [];
    this.currentMeal = null;
    this.currentNutritionData = null;
    this.currentProducts = [];
this.currentProductNutriScore = "";
  }

  async init() {
    this.bindEvents();
    this.showHomePage(false);
    await this.loadHomeData();
    this.hideLoadingOverlay();
  }

  bindEvents() {
    this.searchInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        this.searchRecipes();
      }
    });

    this.categoriesGrid.addEventListener("click", event => {
      var categoryCard = event.target.closest(".category-card");

      if (categoryCard !== null) {
        var category = categoryCard.getAttribute("data-category");
        this.loadRecipesByCategory(category);
      }
    });

    this.areaFiltersContainer.addEventListener("click", event => {
      var areaButton = event.target.closest(".area-filter");

      if (areaButton !== null) {
        var area = areaButton.getAttribute("data-area");
        this.loadRecipesByArea(area);
        this.setActiveAreaButton(areaButton);
      }
    });

    this.recipesGrid.addEventListener("click", event => {
      var recipeCard = event.target.closest(".recipe-card");

      if (recipeCard !== null) {
        var mealId = recipeCard.getAttribute("data-meal-id");
        this.showMealDetails(mealId);
      }
    });

    this.mealDetailsSection.addEventListener("click", event => {
      if (event.target.closest("#back-to-meals-btn") !== null) {
        this.showHomePage();
      }

      if (event.target.closest("#log-meal-btn") !== null) {
        this.openLogMealModal();
      }
    });

    this.productsSection.addEventListener("click", event => {
  var searchButton = event.target.closest("#search-product-btn");
  var barcodeButton = event.target.closest("#lookup-barcode-btn");
  var categoryButton = event.target.closest(".product-category-btn");
  var nutriScoreButton = event.target.closest(".nutri-score-filter");
 var productCard = event.target.closest(".product-card");

if (productCard !== null) {
  var productIndex = Number(productCard.getAttribute("data-index"));
  this.openProductModal(productIndex);
}

  if (searchButton !== null) {
    this.searchProducts();
  }

  if (barcodeButton !== null) {
    this.searchProductByBarcode();
  }

  if (categoryButton !== null) {
    var category = categoryButton.getAttribute("data-category");

    if (category === null || category === "") {
      category = categoryButton.textContent.trim();
    }

    this.loadProductsByCategory(category);
  }

  if (nutriScoreButton !== null) {
    var grade = nutriScoreButton.getAttribute("data-grade");

    if (grade === null) {
      grade = "";
    }

    this.currentProductNutriScore = grade;
    this.updateNutriScoreButtons(nutriScoreButton);
    this.renderProductsList();
  }

  if (addProductButton !== null) {
    var productIndex = Number(addProductButton.getAttribute("data-index"));
    this.addProductToLog(productIndex);
  }
});

this.productsSection.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    if (event.target.id === "product-search-input") {
      this.searchProducts();
    }

    if (event.target.id === "barcode-input") {
      this.searchProductByBarcode();
    }
  }
});

    this.foodlogSection.addEventListener("click", event => {
      var deleteButton = event.target.closest(".delete-foodlog-item");
      var clearButton = event.target.closest("#clear-foodlog");

      if (deleteButton !== null) {
        var itemId = Number(deleteButton.getAttribute("data-id"));
        this.state.deleteItem(itemId);
        this.renderFoodLog();
      }

      if (clearButton !== null) {
        Swal.fire({
          title: "Clear today's log?",
          text: "This will remove all items logged today.",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Clear All",
          cancelButtonText: "Cancel",
          confirmButtonColor: "#ef4444"
        }).then(result => {
          if (result.isConfirmed) {
            this.state.clearTodayLog();
            this.renderFoodLog();
          }
        });
      }
    });

    this.navLinks[0].addEventListener("click", event => {
      event.preventDefault();
      this.showHomePage();
    });

    this.navLinks[1].addEventListener("click", event => {
      event.preventDefault();
      this.showProductsPage();
    });

    this.navLinks[2].addEventListener("click", event => {
      event.preventDefault();
      this.showFoodLogPage();
    });
  }

  async loadHomeData() {
    try {
      this.recipesGrid.innerHTML = this.components.renderLoading();

      var categories = await this.api.getCategories();
      var areas = await this.api.getAreas();
      var meals = await this.api.searchMeals("chicken");

      this.categoriesGrid.innerHTML = this.components.renderCategoryCards(categories);
      this.areaFiltersContainer.innerHTML = this.components.renderAreaButtons(areas);

      this.currentMeals = meals;
      this.recipesGrid.innerHTML = this.components.renderMealCards(meals);
      this.recipesCount.textContent = "Showing " + meals.length + " recipes";
    } catch (error) {
      this.recipesGrid.innerHTML = this.components.renderEmptyState();
      this.recipesCount.textContent = "No recipes found";
    }
  }

  async searchRecipes() {
    var query = this.searchInput.value.trim();

    if (query === "") {
      query = "chicken";
    }

    try {
      this.recipesGrid.innerHTML = this.components.renderLoading();

      var meals = await this.api.searchMeals(query);

      this.currentMeals = meals;
      this.recipesGrid.innerHTML = this.components.renderMealCards(meals);
      this.recipesCount.textContent = "Showing " + meals.length + " recipes";
    } catch (error) {
      this.recipesGrid.innerHTML = this.components.renderEmptyState();
      this.recipesCount.textContent = "No recipes found";
    }
  }

  async loadRecipesByCategory(category) {
    try {
      this.recipesGrid.innerHTML = this.components.renderLoading();

      var meals = await this.api.getMealsByCategory(category);

      this.currentMeals = meals;
      this.recipesGrid.innerHTML = this.components.renderMealCards(meals);
      this.recipesCount.textContent = "Showing " + meals.length + " " + category + " recipes";
    } catch (error) {
      this.recipesGrid.innerHTML = this.components.renderEmptyState();
      this.recipesCount.textContent = "No recipes found";
    }
  }

  async loadRecipesByArea(area) {
    try {
      this.recipesGrid.innerHTML = this.components.renderLoading();

      var meals = [];

      if (area === "") {
        meals = await this.api.searchMeals("chicken");
        this.recipesCount.textContent = "Showing " + meals.length + " recipes";
      } else {
        meals = await this.api.getMealsByArea(area);
        this.recipesCount.textContent = "Showing " + meals.length + " " + area + " recipes";
      }

      this.currentMeals = meals;
      this.recipesGrid.innerHTML = this.components.renderMealCards(meals);
    } catch (error) {
      this.recipesGrid.innerHTML = this.components.renderEmptyState();
      this.recipesCount.textContent = "No recipes found";
    }
  }

  async showMealDetails(mealId) {
    try {
      this.mealDetailsSection.innerHTML = this.components.renderLoading();

      this.hideAllSections();
      this.mealDetailsSection.style.display = "block";
      this.updateHeader("Recipe Details", "View full recipe information and nutrition facts");
      this.setActiveNav(0);

      var meal = await this.api.getMealById(mealId);

      if (meal === null) {
        this.mealDetailsSection.innerHTML = this.components.renderEmptyState();
        return;
      }

      var nutritionData = null;

      try {
        nutritionData = await this.api.analyzeNutrition(meal);
      } catch (error) {
        nutritionData = {
          recipeName: meal.strMeal,
          servings: 4,
          totalWeight: 0,
          totals: {
            calories: 0,
            protein: 0,
            fat: 0,
            carbs: 0,
            fiber: 0,
            sugar: 0,
            saturatedFat: 0,
            cholesterol: 0,
            sodium: 0
          },
          perServing: {
            calories: 0,
            protein: 0,
            fat: 0,
            carbs: 0,
            fiber: 0,
            sugar: 0,
            saturatedFat: 0,
            cholesterol: 0,
            sodium: 0
          }
        };
      }

      this.currentMeal = meal;
      this.currentNutritionData = nutritionData;

      this.mealDetailsSection.innerHTML = this.components.renderMealDetails(
        meal,
        nutritionData
      );

      this.changeUrl("meal/" + this.createSlug(meal.strMeal));
    } catch (error) {
      this.mealDetailsSection.innerHTML = this.components.renderEmptyState();
    }
  }

  openLogMealModal() {
    if (this.currentMeal === null || this.currentNutritionData === null) {
      return;
    }

    var servings = 1;
    var app = this;

    Swal.fire({
      html: '<div id="log-meal-modal-content"></div>',
      showConfirmButton: false,
      showCloseButton: false,
      width: 560,
      padding: 0,
      background: "transparent",
      didOpen: function () {
        function updateModal() {
          var modalContent = document.getElementById("log-meal-modal-content");

          if (modalContent !== null) {
            modalContent.innerHTML = app.components.renderLogMealModal(
              app.currentMeal,
              app.currentNutritionData,
              servings
            );
          }

          bindModalButtons();
        }

        function bindModalButtons() {
          var decreaseBtn = document.getElementById("decrease-servings");
          var increaseBtn = document.getElementById("increase-servings");
          var cancelBtn = document.getElementById("cancel-log-meal");
          var confirmBtn = document.getElementById("confirm-log-meal");

          if (decreaseBtn !== null) {
            decreaseBtn.addEventListener("click", function () {
              if (servings > 0.5) {
                servings = servings - 0.5;
                updateModal();
              }
            });
          }

          if (increaseBtn !== null) {
            increaseBtn.addEventListener("click", function () {
              servings = servings + 0.5;
              updateModal();
            });
          }

          if (cancelBtn !== null) {
            cancelBtn.addEventListener("click", function () {
              Swal.close();
            });
          }

          if (confirmBtn !== null) {
            confirmBtn.addEventListener("click", function () {
              var loggedMeal = app.state.addMeal(
                app.currentMeal,
                app.currentNutritionData,
                servings
              );

              Swal.fire({
                icon: "success",
                title: "Meal Logged!",
                html:
                  "<p>" +
                  app.currentMeal.strMeal +
                  " (" +
                  servings +
                  " servings) has been added to your daily log.</p>" +
                  '<p class="text-emerald-600 font-bold mt-2">+' +
                  loggedMeal.calories +
                  " calories</p>",
                confirmButtonColor: "#059669"
              });
            });
          }
        }

        updateModal();
      }
    });
  }

  showHomePage(updateUrl = true) {
    this.hideAllSections();

    this.searchFiltersSection.style.display = "block";
    this.mealCategoriesSection.style.display = "block";
    this.allRecipesSection.style.display = "block";

    this.updateHeader("Meals & Recipes", "Discover delicious and nutritious recipes tailored for you");
    this.setActiveNav(0);

    if (updateUrl) {
      this.changeUrl("home");
    }
  }

  async loadProductsPageData() {
  var categoriesContainer = document.getElementById("product-categories");
  var productsGrid = document.getElementById("products-grid");
  var productsCount = document.getElementById("products-count");

  try {
    if (productsGrid !== null) {
      productsGrid.innerHTML = this.components.renderProductsEmpty(
        "Search for products to see results"
      );
    }

    if (productsCount !== null) {
      productsCount.textContent = "Search for products to see results";
    }

    var categories = await this.api.getProductCategories();

    if (categoriesContainer !== null && categories.length > 0) {
      categoriesContainer.innerHTML = this.components.renderProductCategoryButtons(categories);
    }
  } catch (error) {
    if (productsGrid !== null) {
      productsGrid.innerHTML = this.components.renderProductsEmpty(
        "Products failed to load"
      );
    }
  }
}

async searchProducts() {
  var input = document.getElementById("product-search-input");
  var productsGrid = document.getElementById("products-grid");
  var productsCount = document.getElementById("products-count");

  if (input === null || productsGrid === null) {
    return;
  }

  var query = input.value.trim();

  if (query === "") {
    Swal.fire({
      icon: "warning",
      title: "Search required",
      text: "Please enter a product name.",
      confirmButtonColor: "#059669"
    });

    return;
  }

  try {
    productsGrid.innerHTML = this.components.renderLoading();

    var products = await this.api.searchProducts(query);

    this.currentProducts = products;
    this.currentProductNutriScore = "";
    this.resetNutriScoreButtons();
    this.renderProductsList();

    if (productsCount !== null) {
      productsCount.textContent = "Showing " + this.getFilteredProducts().length + " products";
    }
  } catch (error) {
    this.currentProducts = [];
    productsGrid.innerHTML = this.components.renderProductsEmpty("No products found");

    if (productsCount !== null) {
      productsCount.textContent = "No products found";
    }
  }
}

async searchProductByBarcode() {
  var input = document.getElementById("barcode-input");
  var productsGrid = document.getElementById("products-grid");
  var productsCount = document.getElementById("products-count");

  if (input === null || productsGrid === null) {
    return;
  }

  var barcode = input.value.trim();

  if (barcode === "") {
    Swal.fire({
      icon: "warning",
      title: "Barcode required",
      text: "Please enter a barcode number.",
      confirmButtonColor: "#059669"
    });

    return;
  }

  try {
    productsGrid.innerHTML = this.components.renderLoading();

    var product = await this.api.getProductByBarcode(barcode);

    if (product === null || product === undefined || product.error !== undefined) {
      this.currentProducts = [];
    } else {
      this.currentProducts = [product];
    }

    this.currentProductNutriScore = "";
    this.resetNutriScoreButtons();
    this.renderProductsList();

    if (productsCount !== null) {
      productsCount.textContent = "Showing " + this.getFilteredProducts().length + " products";
    }
  } catch (error) {
    this.currentProducts = [];
    productsGrid.innerHTML = this.components.renderProductsEmpty("No product found with this barcode");

    if (productsCount !== null) {
      productsCount.textContent = "No product found";
    }
  }
}

async loadProductsByCategory(category) {
  var productsGrid = document.getElementById("products-grid");
  var productsCount = document.getElementById("products-count");

  if (productsGrid === null) {
    return;
  }

  try {
    productsGrid.innerHTML = this.components.renderLoading();

    var products = await this.api.getProductsByCategory(category);

    this.currentProducts = products;
    this.currentProductNutriScore = "";
    this.resetNutriScoreButtons();
    this.renderProductsList();

    if (productsCount !== null) {
      productsCount.textContent = "Showing " + this.getFilteredProducts().length + " " + category + " products";
    }
  } catch (error) {
    this.currentProducts = [];
    productsGrid.innerHTML = this.components.renderProductsEmpty("No products found in this category");

    if (productsCount !== null) {
      productsCount.textContent = "No products found";
    }
  }
}

getFilteredProducts() {
  if (this.currentProductNutriScore === "") {
    return this.currentProducts;
  }

  var filteredProducts = [];

  for (var i = 0; i < this.currentProducts.length; i++) {
    var grade = this.components.getProductNutriScore(this.currentProducts[i]);

    if (grade.toString().toLowerCase() === this.currentProductNutriScore.toLowerCase()) {
      filteredProducts.push(this.currentProducts[i]);
    }
  }

  return filteredProducts;
}

renderProductsList() {
  var productsGrid = document.getElementById("products-grid");
  var productsCount = document.getElementById("products-count");
  var filteredProducts = this.getFilteredProducts();

  if (productsGrid !== null) {
    productsGrid.innerHTML = this.components.renderProductCards(filteredProducts);
  }

  if (productsCount !== null) {
    productsCount.textContent = "Showing " + filteredProducts.length + " products";
  }
}


openProductModal(productIndex) {
  var products = this.getFilteredProducts();
  var product = products[productIndex];

  if (product === undefined) {
    return;
  }

  var app = this;

  Swal.fire({
    html: '<div id="product-modal-content"></div>',
    showConfirmButton: false,
    showCloseButton: false,
    width: 900,
    padding: 0,
    background: "transparent",
    didOpen: function () {
      var modalContent = document.getElementById("product-modal-content");

      if (modalContent !== null) {
        modalContent.innerHTML = app.components.renderProductDetailsModal(product);
      }

      var closeX = document.getElementById("close-product-modal-x");
      var cancelButton = document.getElementById("cancel-log-product");
      var confirmButton = document.getElementById("confirm-log-product");

      if (closeX !== null) {
        closeX.addEventListener("click", function () {
          Swal.close();
        });
      }

      if (cancelButton !== null) {
        cancelButton.addEventListener("click", function () {
          Swal.close();
        });
      }

      if (confirmButton !== null) {
        confirmButton.addEventListener("click", function () {
          var loggedProduct = app.state.addProduct(product, 1);

          Swal.fire({
            icon: "success",
            title: "Food Logged!",
            html:
              "<p>" +
              app.components.getProductName(product) +
              " has been added to your daily log.</p>" +
              '<p class="text-emerald-600 font-bold mt-2">+' +
              loggedProduct.calories +
              " calories</p>",
            confirmButtonColor: "#059669"
          });
        });
      }
    }
  });
}

addProductToLog(productIndex) {
  var filteredProducts = this.getFilteredProducts();
  var product = filteredProducts[productIndex];

  if (product === undefined) {
    return;
  }

  var loggedProduct = this.state.addProduct(product, 1);

  Swal.fire({
    icon: "success",
    title: "Product Logged!",
    html:
      "<p>" +
      this.components.getProductName(product) +
      " has been added to your daily log.</p>" +
      '<p class="text-emerald-600 font-bold mt-2">+' +
      loggedProduct.calories +
      " calories</p>",
    confirmButtonColor: "#059669"
  });
}

resetNutriScoreButtons() {
  var allButton = document.querySelector('.nutri-score-filter[data-grade=""]');

  if (allButton !== null) {
    this.updateNutriScoreButtons(allButton);
  }
}

updateNutriScoreButtons(activeButton) {
  var buttons = document.querySelectorAll(".nutri-score-filter");

  buttons.forEach(button => {
    var grade = button.getAttribute("data-grade");

    if (grade === "") {
      button.className =
        "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-gray-100 text-gray-700 hover:bg-gray-200";
    } else if (grade === "a") {
      button.className =
        "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-green-100 text-green-700 hover:bg-green-200";
    } else if (grade === "b") {
      button.className =
        "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-lime-100 text-lime-700 hover:bg-lime-200";
    } else if (grade === "c") {
      button.className =
        "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-yellow-100 text-yellow-700 hover:bg-yellow-200";
    } else if (grade === "d") {
      button.className =
        "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-orange-100 text-orange-700 hover:bg-orange-200";
    } else if (grade === "e") {
      button.className =
        "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-red-100 text-red-700 hover:bg-red-200";
    }
  });

  activeButton.className =
    "nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-emerald-600 text-white";
}


 showProductsPage() {
  this.hideAllSections();

  this.productsSection.style.display = "block";
  this.updateHeader("Product Scanner", "Search packaged foods by name or barcode");
  this.setActiveNav(1);
  this.changeUrl("products");
  this.loadProductsPageData();
}

  renderFoodLog() {
    var totals = this.state.getTodayTotals();
    var items = this.state.getTodayItems();
    var weeklyData = this.state.getWeeklyData();

    this.foodlogSection.innerHTML = this.components.renderFoodLogPage(
      totals,
      items,
      weeklyData,
      this.state.dailyGoals,
      this.state.getWeeklyAverage(),
      this.state.getTotalItemsThisWeek(),
      this.state.getDaysOnGoal()
    );
  }

  showFoodLogPage() {
    this.hideAllSections();

    this.foodlogSection.style.display = "block";
    this.renderFoodLog();

    this.updateHeader("Food Log", "Track your daily nutrition and food intake");
    this.setActiveNav(2);
    this.changeUrl("foodlog");
  }

  hideAllSections() {
    this.searchFiltersSection.style.display = "none";
    this.mealCategoriesSection.style.display = "none";
    this.allRecipesSection.style.display = "none";
    this.mealDetailsSection.style.display = "none";
    this.productsSection.style.display = "none";
    this.foodlogSection.style.display = "none";
  }

  hideLoadingOverlay() {
    if (this.loadingOverlay !== null) {
      this.loadingOverlay.style.display = "none";
    }
  }

  updateHeader(title, subtitle) {
    this.headerTitle.textContent = title;
    this.headerSubtitle.textContent = subtitle;
  }

  setActiveNav(activeIndex) {
    for (var i = 0; i < this.navLinks.length; i++) {
      this.navLinks[i].className =
        "nav-link flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-all";

      var span = this.navLinks[i].querySelector("span");

      if (span !== null) {
        span.className = "font-medium";
      }
    }

    this.navLinks[activeIndex].className =
      "nav-link flex items-center gap-3 px-3 py-2.5 bg-emerald-50 text-emerald-700 rounded-lg transition-all";

    var activeSpan = this.navLinks[activeIndex].querySelector("span");

    if (activeSpan !== null) {
      activeSpan.className = "font-semibold";
    }
  }

  setActiveAreaButton(activeButton) {
    var buttons = document.querySelectorAll(".area-filter");

    buttons.forEach(button => {
      button.className =
        "area-filter px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all";
    });

    activeButton.className =
      "area-filter px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all";
  }

  createSlug(text) {
    return text
      .toLowerCase()
      .replaceAll(" ", "-")
      .replaceAll("/", "-")
      .replaceAll("&", "and");
  }

  changeUrl(path) {
    try {
      history.pushState({}, "", "/" + path);
    } catch (error) {}
  }
}

var app = new NutriPlanApp();
app.init();