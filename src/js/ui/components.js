export default class Components {
  escapeHtml(text) {
    if (text === null || text === undefined) {
      return "";
    }

    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  getShortText(text) {
    if (text === null || text === undefined || text === "") {
      return "Delicious recipe to try!";
    }

    if (text.length > 95) {
      return text.slice(0, 95) + "...";
    }

    return text;
  }

  getIngredients(meal) {
    var ingredients = [];

    for (var i = 1; i <= 20; i++) {
      var ingredient = meal["strIngredient" + i];
      var measure = meal["strMeasure" + i];

      if (ingredient !== null && ingredient !== undefined && ingredient.trim() !== "") {
        ingredients.push({
          name: ingredient,
          measure: measure || ""
        });
      }
    }

    return ingredients;
  }

  getYoutubeEmbed(url) {
    if (url === null || url === undefined || url === "") {
      return "";
    }

    var videoId = "";

    if (url.includes("watch?v=")) {
      videoId = url.split("watch?v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0];
    }

    if (videoId === "") {
      return "";
    }

    return "https://www.youtube.com/embed/" + videoId;
  }

  getInstructionSteps(instructions) {
    if (instructions === null || instructions === undefined || instructions === "") {
      return [];
    }

    var cleanText = instructions.replaceAll("\r\n", "\n");
    var lines = cleanText.split("\n");
    var steps = [];

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();

      if (line.length > 15) {
        steps.push(line);
      }
    }

    if (steps.length > 1) {
      return steps;
    }

    var sentences = instructions.split(".");
    var groupedSteps = [];
    var currentStep = "";
    var sentenceCounter = 0;

    for (var j = 0; j < sentences.length; j++) {
      var sentence = sentences[j].trim();

      if (sentence.length > 10) {
        currentStep += sentence + ". ";
        sentenceCounter++;
      }

      if (sentenceCounter === 3) {
        groupedSteps.push(currentStep.trim());
        currentStep = "";
        sentenceCounter = 0;
      }
    }

    if (currentStep.trim() !== "") {
      groupedSteps.push(currentStep.trim());
    }

    return groupedSteps;
  }

  getSafeNutritionData(nutritionData) {
    if (nutritionData === null || nutritionData === undefined) {
      return {
        servings: 4,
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

    return nutritionData;
  }

  getNutritionNumber(value) {
    if (value === null || value === undefined || isNaN(value)) {
      return 0;
    }

    return Math.round(Number(value));
  }

  getProgress(value, goal) {
    var progress = (value / goal) * 100;

    if (progress > 100) {
      return 100;
    }

    return progress;
  }

  renderNutritionLine(title, value, unit, color, goal) {
    var number = this.getNutritionNumber(value);

    return (
      '<div>' +
      '<div class="flex items-center justify-between mb-2">' +
      '<div class="flex items-center gap-2">' +
      '<span class="w-3 h-3 rounded-full" style="background-color:' +
      color +
      '"></span>' +
      '<span class="text-gray-700">' +
      title +
      "</span>" +
      "</div>" +
      '<strong class="text-gray-900">' +
      number +
      unit +
      "</strong>" +
      "</div>" +
      '<div class="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">' +
      '<div class="h-full rounded-full" style="width:' +
      this.getProgress(number, goal) +
      "%; background-color:" +
      color +
      '"></div>' +
      "</div>" +
      "</div>"
    );
  }

  renderAreaButtons(areas) {
    var html =
      '<button class="area-filter px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all" data-area="">' +
      "All Cuisines" +
      "</button>";

    var limit = Math.min(areas.length, 15);

    for (var i = 0; i < limit; i++) {
      html +=
        '<button class="area-filter px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" data-area="' +
        this.escapeHtml(areas[i].strArea) +
        '">' +
        this.escapeHtml(areas[i].strArea) +
        "</button>";
    }

    return html;
  }

  renderCategoryCards(categories) {
    var colors = [
      "from-red-50 to-rose-50 border-red-200",
      "from-yellow-50 to-orange-50 border-yellow-200",
      "from-pink-50 to-rose-50 border-pink-200",
      "from-orange-50 to-amber-50 border-orange-200",
      "from-slate-50 to-gray-50 border-slate-200",
      "from-yellow-50 to-amber-50 border-yellow-200",
      "from-red-50 to-rose-50 border-red-200",
      "from-cyan-50 to-blue-50 border-cyan-200",
      "from-green-50 to-emerald-50 border-green-200",
      "from-teal-50 to-cyan-50 border-teal-200",
      "from-emerald-50 to-green-50 border-emerald-200",
      "from-lime-50 to-green-50 border-lime-200"
    ];

    var iconColors = [
      "from-red-400 to-rose-500",
      "from-yellow-400 to-orange-500",
      "from-pink-400 to-rose-500",
      "from-orange-400 to-amber-500",
      "from-slate-400 to-gray-500",
      "from-yellow-400 to-amber-500",
      "from-red-400 to-rose-500",
      "from-cyan-400 to-blue-500",
      "from-green-400 to-emerald-500",
      "from-teal-400 to-cyan-500",
      "from-emerald-400 to-green-500",
      "from-lime-400 to-green-500"
    ];

    var icons = [
      "fa-drumstick-bite",
      "fa-drumstick-bite",
      "fa-cake-candles",
      "fa-drumstick-bite",
      "fa-bowl-food",
      "fa-burger",
      "fa-bacon",
      "fa-fish",
      "fa-bowl-rice",
      "fa-utensils",
      "fa-leaf",
      "fa-seedling"
    ];

    var html = "";
    var limit = Math.min(categories.length, 12);

    for (var i = 0; i < limit; i++) {
      html +=
        '<div class="category-card bg-gradient-to-br ' +
        colors[i] +
        ' rounded-xl p-3 border hover:shadow-md cursor-pointer transition-all group" data-category="' +
        this.escapeHtml(categories[i].strCategory) +
        '">' +
        '<div class="flex items-center gap-2.5">' +
        '<div class="text-white w-9 h-9 bg-gradient-to-br ' +
        iconColors[i] +
        ' rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">' +
        '<i class="fa-solid ' +
        icons[i] +
        '"></i>' +
        "</div>" +
        "<div>" +
        '<h3 class="text-sm font-bold text-gray-900">' +
        this.escapeHtml(categories[i].strCategory) +
        "</h3>" +
        "</div>" +
        "</div>" +
        "</div>";
    }

    return html;
  }

  renderMealCards(meals) {
    if (meals.length === 0) {
      return this.renderEmptyState();
    }

    var html = "";

    for (var i = 0; i < meals.length; i++) {
      html +=
        '<div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-meal-id="' +
        meals[i].idMeal +
        '">' +
        '<div class="relative h-48 overflow-hidden">' +
        '<img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="' +
        meals[i].strMealThumb +
        '" alt="' +
        this.escapeHtml(meals[i].strMeal) +
        '" loading="lazy" />' +
        '<div class="absolute bottom-3 left-3 flex gap-2">' +
        '<span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">' +
        '<i class="fa-solid fa-tag text-emerald-600 mr-1"></i>' +
        this.escapeHtml(meals[i].strCategory || "Recipe") +
        "</span>" +
        '<span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">' +
        '<i class="fa-solid fa-globe text-blue-500 mr-1"></i>' +
        this.escapeHtml(meals[i].strArea || "International") +
        "</span>" +
        "</div>" +
        "</div>" +
        '<div class="p-4">' +
        '<h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">' +
        this.escapeHtml(meals[i].strMeal) +
        "</h3>" +
        '<p class="text-xs text-gray-600 mb-3 line-clamp-2">' +
        this.escapeHtml(this.getShortText(meals[i].strInstructions)) +
        "</p>" +
        '<div class="flex items-center justify-between text-xs">' +
        '<span class="font-semibold text-gray-900">' +
        '<i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>' +
        this.escapeHtml(meals[i].strCategory || "Recipe") +
        "</span>" +
        '<span class="font-semibold text-gray-500">' +
        '<i class="fa-solid fa-globe text-blue-500 mr-1"></i>' +
        this.escapeHtml(meals[i].strArea || "International") +
        "</span>" +
        "</div>" +
        "</div>" +
        "</div>";
    }

    return html;
  }

  renderLoading() {
    return (
      '<div class="flex items-center justify-center py-12">' +
      '<div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>' +
      "</div>"
    );
  }

  renderEmptyState() {
    return (
      '<div class="col-span-4 flex flex-col items-center justify-center py-12 text-center">' +
      '<div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">' +
      '<i class="fa-solid fa-search text-gray-400 text-2xl"></i>' +
      "</div>" +
      '<p class="text-gray-500 text-lg">No recipes found</p>' +
      '<p class="text-gray-400 text-sm mt-2">Try searching for something else</p>' +
      "</div>"
    );
  }

  renderLogMealModal(meal, nutritionData, servings) {
    var nutrition = nutritionData.perServing;

    return (
      '<div class="bg-white rounded-3xl p-8 text-left shadow-2xl">' +
      '<div class="flex items-start gap-4 mb-7">' +
      '<img src="' +
      meal.strMealThumb +
      '" alt="' +
      this.escapeHtml(meal.strMeal) +
      '" class="w-16 h-16 object-cover rounded-2xl" />' +
      "<div>" +
      '<h2 class="text-2xl font-bold text-gray-900 leading-tight">Log This Meal</h2>' +
      '<p class="text-gray-500 text-base mt-1">' +
      this.escapeHtml(meal.strMeal) +
      "</p>" +
      "</div>" +
      "</div>" +
      '<div class="mb-8">' +
      '<label class="block text-gray-700 font-semibold mb-4">Number of Servings</label>' +
      '<div class="flex items-center gap-3">' +
      '<button id="decrease-servings" class="w-14 h-14 bg-gray-100 hover:bg-gray-200 rounded-xl text-2xl font-bold text-gray-600 transition-all">−</button>' +
      '<div class="w-24 h-14 border border-gray-200 rounded-xl flex items-center justify-center text-2xl font-bold text-gray-900 bg-white">' +
      servings +
      "</div>" +
      '<button id="increase-servings" class="w-14 h-14 bg-gray-100 hover:bg-gray-200 rounded-xl text-2xl font-bold text-gray-600 transition-all">+</button>' +
      "</div>" +
      "</div>" +
      '<div class="bg-emerald-50 rounded-2xl p-5 mb-8">' +
      '<p class="text-gray-600 mb-5">Estimated nutrition per serving:</p>' +
      '<div class="grid grid-cols-4 gap-4 text-center">' +
      "<div>" +
      '<p class="text-2xl font-bold text-emerald-600">' +
      this.getNutritionNumber(nutrition.calories) +
      "</p>" +
      '<p class="text-sm text-gray-500">Calories</p>' +
      "</div>" +
      "<div>" +
      '<p class="text-2xl font-bold text-blue-600">' +
      this.getNutritionNumber(nutrition.protein) +
      "g</p>" +
      '<p class="text-sm text-gray-500">Protein</p>' +
      "</div>" +
      "<div>" +
      '<p class="text-2xl font-bold text-orange-500">' +
      this.getNutritionNumber(nutrition.carbs) +
      "g</p>" +
      '<p class="text-sm text-gray-500">Carbs</p>' +
      "</div>" +
      "<div>" +
      '<p class="text-2xl font-bold text-purple-600">' +
      this.getNutritionNumber(nutrition.fat) +
      "g</p>" +
      '<p class="text-sm text-gray-500">Fat</p>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="grid grid-cols-2 gap-4">' +
      '<button id="cancel-log-meal" class="h-16 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold text-gray-700 text-lg transition-all">Cancel</button>' +
      '<button id="confirm-log-meal" class="h-16 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-white text-lg transition-all">' +
      '<i class="fa-solid fa-clipboard-list mr-2"></i>' +
      "Log Meal" +
      "</button>" +
      "</div>" +
      "</div>"
    );
  }

  renderFoodLogProgressCard(title, value, goal, unit, bgClass, barClass, textClass) {
  var percentage = this.getProgress(value, goal);

  var activeBarClass = barClass;
  var activeTextClass = textClass;

  if (percentage >= 100) {
    activeBarClass = "bg-red-500";
    activeTextClass = "text-red-500";
  }

  return (
    '<div class="' +
    bgClass +
    ' rounded-xl p-4">' +
    '<div class="flex items-center justify-between mb-2">' +
    '<span class="text-sm font-semibold text-gray-700">' +
    title +
    "</span>" +
    '<span class="text-sm font-bold ' +
    activeTextClass +
    '">' +
    Math.round(percentage) +
    "%</span>" +
    "</div>" +
    '<div class="w-full bg-gray-200 rounded-full h-2.5 mb-3">' +
    '<div class="' +
    activeBarClass +
    ' h-2.5 rounded-full" style="width: ' +
    percentage +
    '%"></div>' +
    "</div>" +
    '<div class="flex items-center justify-between text-sm">' +
    '<span class="font-bold ' +
    activeTextClass +
    '">' +
    this.getNutritionNumber(value) +
    " " +
    unit +
    "</span>" +
    '<span class="text-gray-500">/ ' +
    goal +
    " " +
    unit +
    "</span>" +
    "</div>" +
    "</div>"
  );
}

  renderLoggedItems(items) {
    if (items.length === 0) {
      return (
        '<div class="text-center py-8 text-gray-500">' +
        '<i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>' +
        '<p class="font-medium">No meals logged today</p>' +
        '<p class="text-sm">Add meals from the Meals page or scan products</p>' +
        "</div>"
      );
    }

    var html = "";

    for (var i = 0; i < items.length; i++) {
      html +=
        '<div class="flex items-center gap-4 bg-gray-50 rounded-xl p-4">' +
        '<img src="' +
        items[i].image +
        '" alt="' +
        this.escapeHtml(items[i].name) +
        '" class="w-16 h-16 rounded-xl object-cover" />' +
        '<div class="flex-1">' +
        '<h4 class="font-bold text-gray-900">' +
        this.escapeHtml(items[i].name) +
        "</h4>" +
        '<p class="text-sm text-gray-500">' +
        items[i].servings +
        " servings" +
        ' <span class="mx-1">•</span> ' +
        '<span class="text-emerald-600 font-medium">' +
        items[i].type +
        "</span>" +
        "</p>" +
        '<p class="text-sm text-gray-400">' +
        items[i].time +
        "</p>" +
        "</div>" +
        '<div class="text-right">' +
        '<p class="text-xl font-bold text-emerald-600">' +
        items[i].calories +
        "</p>" +
        '<p class="text-xs text-gray-500">kcal</p>' +
        "</div>" +
        '<div class="hidden md:flex items-center gap-2 text-xs">' +
        '<span class="px-2 py-1 bg-blue-50 text-blue-700 rounded-md">' +
        items[i].protein +
        "g P</span>" +
        '<span class="px-2 py-1 bg-amber-50 text-amber-700 rounded-md">' +
        items[i].carbs +
        "g C</span>" +
        '<span class="px-2 py-1 bg-purple-50 text-purple-700 rounded-md">' +
        items[i].fat +
        "g F</span>" +
        "</div>" +
        '<button class="delete-foodlog-item text-gray-400 hover:text-red-500 transition-colors" data-id="' +
        items[i].id +
        '">' +
        '<i class="fa-solid fa-trash"></i>' +
        "</button>" +
        "</div>";
    }

    return html;
  }

  renderWeeklyOverview(weeklyData) {
    var html = '<div class="grid grid-cols-7 gap-3">';

    for (var i = 0; i < weeklyData.length; i++) {
      var cardClass = "bg-gray-50";

      if (weeklyData[i].isToday) {
        cardClass = "bg-indigo-100";
      }

      html +=
        '<div class="' +
        cardClass +
        ' rounded-xl p-4 text-center">' +
        '<p class="text-sm text-gray-500">' +
        weeklyData[i].dayName +
        "</p>" +
        '<p class="font-bold text-gray-900">' +
        weeklyData[i].dayNumber +
        "</p>" +
        '<p class="text-xl font-bold text-emerald-600 mt-3">' +
        weeklyData[i].calories +
        "</p>" +
        '<p class="text-xs text-gray-400">kcal</p>' +
        '<p class="text-xs text-gray-400 mt-1">' +
        weeklyData[i].items +
        " items</p>" +
        "</div>";
    }

    html += "</div>";

    return html;
  }

  renderFoodLogPage(totals, items, weeklyData, dailyGoals, weeklyAverage, totalItemsThisWeek, daysOnGoal) {
    var todayText = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric"
    });

    var clearButtonStyle = "";

    if (items.length === 0) {
      clearButtonStyle = 'style="display: none"';
    }

    return (
      '<div class="max-w-7xl mx-auto">' +
      '<div class="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white">' +
      '<div class="flex items-center justify-between">' +
      "<div>" +
      '<h2 class="text-2xl font-bold mb-2">' +
      '<i class="fa-solid fa-clipboard-list mr-2"></i>' +
      "Daily Food Log" +
      "</h2>" +
      '<p class="opacity-90">Track and monitor your daily nutrition intake</p>' +
      "</div>" +
      '<div class="text-right">' +
      '<p class="text-sm opacity-80">Today</p>' +
      '<p class="text-xl font-bold">' +
      todayText +
      "</p>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">' +
      '<h3 class="text-lg font-bold text-gray-900 mb-4">' +
      '<i class="fa-solid fa-fire text-orange-500 mr-2"></i>' +
      "Today's Nutrition" +
      "</h3>" +
      '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">' +
      this.renderFoodLogProgressCard("Calories", totals.calories, dailyGoals.calories, "kcal", "bg-emerald-50", "bg-emerald-500", "text-emerald-600") +
      this.renderFoodLogProgressCard("Protein", totals.protein, dailyGoals.protein, "g", "bg-blue-50", "bg-blue-500", "text-blue-600") +
      this.renderFoodLogProgressCard("Carbs", totals.carbs, dailyGoals.carbs, "g", "bg-amber-50", "bg-amber-500", "text-amber-600") +
      this.renderFoodLogProgressCard("Fat", totals.fat, dailyGoals.fat, "g", "bg-purple-50", "bg-purple-500", "text-purple-600") +
      "</div>" +
      '<div class="border-t border-gray-200 pt-4">' +
      '<div class="flex items-center justify-between mb-3">' +
      '<h4 class="text-sm font-semibold text-gray-700">Logged Items (' +
      items.length +
      ")</h4>" +
      '<button id="clear-foodlog" class="text-red-500 hover:text-red-600 text-sm font-medium" ' +
      clearButtonStyle +
      ">" +
      '<i class="fa-solid fa-trash mr-1"></i>Clear All' +
      "</button>" +
      "</div>" +
      '<div id="logged-items-list" class="space-y-3">' +
      this.renderLoggedItems(items) +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">' +
      '<h3 class="text-lg font-bold text-gray-900 mb-4">' +
      '<i class="fa-solid fa-calendar-week text-indigo-500 mr-2"></i>' +
      "Weekly Overview" +
      "</h3>" +
      this.renderWeeklyOverview(weeklyData) +
      "</div>" +
      '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
      '<div class="bg-white rounded-xl p-4 border-2 border-gray-200 flex items-center gap-4">' +
      '<div class="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">' +
      '<i class="fa-solid fa-chart-line text-emerald-600 text-xl"></i>' +
      "</div>" +
      "<div>" +
      '<p class="text-sm text-gray-500">Weekly Average</p>' +
      '<p class="text-xl font-bold text-gray-900">' +
      weeklyAverage +
      " kcal</p>" +
      "</div>" +
      "</div>" +
      '<div class="bg-white rounded-xl p-4 border-2 border-gray-200 flex items-center gap-4">' +
      '<div class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">' +
      '<i class="fa-solid fa-utensils text-blue-600 text-xl"></i>' +
      "</div>" +
      "<div>" +
      '<p class="text-sm text-gray-500">Total Items This Week</p>' +
      '<p class="text-xl font-bold text-gray-900">' +
      totalItemsThisWeek +
      " items</p>" +
      "</div>" +
      "</div>" +
      '<div class="bg-white rounded-xl p-4 border-2 border-gray-200 flex items-center gap-4">' +
      '<div class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">' +
      '<i class="fa-solid fa-bullseye text-purple-600 text-xl"></i>' +
      "</div>" +
      "<div>" +
      '<p class="text-sm text-gray-500">Days On Goal</p>' +
      '<p class="text-xl font-bold text-gray-900">' +
      daysOnGoal +
      " / 7</p>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }

getProductName(product) {
  return (
    product.product_name ||
    product.name ||
    product.generic_name ||
    product.brands ||
    "Unknown Product"
  );
}

getProductImage(product) {
  return (
    product.image_url ||
    product.image_front_url ||
    product.image ||
    product.imageUrl ||
    ""
  );
}

getProductBrand(product) {
  return product.brands || product.brand || "Unknown brand";
}

getProductNutriScore(product) {
  return (
    product.nutriscore_grade ||
    product.nutriScore ||
    product.nutriscore ||
    product.nutrition_grade_fr ||
    "unknown"
  );
}

getProductNovaGroup(product) {
  return product.nova_group || product.nova_groups || product.novaGroup || "";
}

getProductQuantity(product) {
  return product.quantity || product.product_quantity || product.serving_size || "100g";
}

getProductCategory(product) {
  if (
    product.categories_tags !== undefined &&
    Array.isArray(product.categories_tags) &&
    product.categories_tags.length > 0
  ) {
    return this.cleanCategoryName(product.categories_tags[0]);
  }

  return (
    product.category ||
    product.categories ||
    product.main_category ||
    "Product"
  );
}

cleanCategoryName(category) {
  if (category === null || category === undefined) {
    return "Product";
  }

  return String(category)
    .replace("en:", "")
    .replaceAll("-", " ");
}

getProductNutrition(product) {
  var nutriments = product.nutriments || product.nutrients || product.nutrition || {};

  return {
    calories:
      product.calories ||
      product.energyKcal ||
      nutriments["energy-kcal_100g"] ||
      nutriments.energyKcal ||
      nutriments.calories ||
      nutriments.calories_100g ||
      0,

    protein:
      product.protein ||
      product.proteins ||
      nutriments.proteins_100g ||
      nutriments.protein ||
      nutriments.proteins ||
      0,

    carbs:
      product.carbs ||
      product.carbohydrates ||
      nutriments.carbohydrates_100g ||
      nutriments.carbs ||
      nutriments.carbohydrates ||
      0,

    fat:
      product.fat ||
      nutriments.fat_100g ||
      nutriments.fat ||
      0,

    sugar:
      product.sugar ||
      nutriments.sugars_100g ||
      nutriments.sugar ||
      nutriments.sugars ||
      0,

    fiber:
      product.fiber ||
      nutriments.fiber_100g ||
      nutriments.fiber ||
      0,

    saturatedFat:
      product.saturatedFat ||
      product.saturated_fat ||
      nutriments["saturated-fat_100g"] ||
      nutriments.saturatedFat ||
      nutriments.saturated_fat ||
      0,

    salt:
      product.salt ||
      nutriments.salt_100g ||
      nutriments.salt ||
      0
  };
}

getNutriScoreColor(score) {
  var grade = score.toString().toLowerCase();

  if (grade === "a") {
    return "bg-green-500";
  }

  if (grade === "b") {
    return "bg-lime-500";
  }

  if (grade === "c") {
    return "bg-yellow-500";
  }

  if (grade === "d") {
    return "bg-orange-500";
  }

  if (grade === "e") {
    return "bg-red-500";
  }

  return "bg-gray-500";
}

getNutriScoreText(score) {
  var grade = score.toString().toLowerCase();

  if (grade === "a") {
    return "Excellent";
  }

  if (grade === "b") {
    return "Good";
  }

  if (grade === "c") {
    return "Average";
  }

  if (grade === "d") {
    return "Poor";
  }

  if (grade === "e") {
    return "Bad";
  }

  return "Unknown";
}

getNovaColor(novaGroup) {
  var nova = Number(novaGroup);

  if (nova === 1) {
    return "bg-green-500";
  }

  if (nova === 2) {
    return "bg-lime-500";
  }

  if (nova === 3) {
    return "bg-orange-500";
  }

  if (nova === 4) {
    return "bg-red-500";
  }

  return "bg-gray-500";
}

getNovaText(novaGroup) {
  var nova = Number(novaGroup);

  if (nova === 1) {
    return "Unprocessed";
  }

  if (nova === 2) {
    return "Processed ingredients";
  }

  if (nova === 3) {
    return "Processed";
  }

  if (nova === 4) {
    return "Ultra-processed";
  }

  return "Unknown";
}

getNutritionWidth(value, maxValue) {
  var number = Number(value);

  if (isNaN(number) || number <= 0) {
    return 5;
  }

  var width = (number / maxValue) * 100;

  if (width > 100) {
    return 100;
  }

  if (width < 5) {
    return 5;
  }

  return width;
}

renderProductImage(product, imageClass, iconClass) {
  var image = this.getProductImage(product);
  var productName = this.getProductName(product);

  if (image !== "") {
    return (
      '<img class="' +
      imageClass +
      '" src="' +
      image +
      '" alt="' +
      this.escapeHtml(productName) +
      '" loading="lazy" />'
    );
  }

  return (
    '<div class="' +
    iconClass +
    '">' +
    '<i class="fa-solid fa-box"></i>' +
    "</div>"
  );
}

renderProductCategoryButtons(categories) {
  if (categories.length === 0) {
    return "";
  }

  var colorClasses = [
    "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
    "bg-blue-100 text-blue-700 hover:bg-blue-200",
    "bg-amber-100 text-amber-700 hover:bg-amber-200",
    "bg-purple-100 text-purple-700 hover:bg-purple-200",
    "bg-rose-100 text-rose-700 hover:bg-rose-200",
    "bg-green-100 text-green-700 hover:bg-green-200",
    "bg-orange-100 text-orange-700 hover:bg-orange-200",
    "bg-red-100 text-red-700 hover:bg-red-200"
  ];

  var icons = [
    "fa-cookie",
    "fa-glass-water",
    "fa-bread-slice",
    "fa-ice-cream",
    "fa-cheese",
    "fa-apple-whole",
    "fa-carrot",
    "fa-drumstick-bite"
  ];

  var html = "";
  var limit = Math.min(categories.length, 8);

  for (var i = 0; i < limit; i++) {
    var categoryName = "";

    if (typeof categories[i] === "string") {
      categoryName = categories[i];
    } else {
      categoryName =
        categories[i].name ||
        categories[i].category ||
        categories[i].id ||
        categories[i].slug ||
        "Category";
    }

    html +=
      '<button class="product-category-btn px-4 py-2 ' +
      colorClasses[i] +
      ' rounded-lg text-sm font-medium whitespace-nowrap transition-all" data-category="' +
      this.escapeHtml(categoryName) +
      '">' +
      '<i class="fa-solid ' +
      icons[i] +
      ' mr-1.5"></i>' +
      this.escapeHtml(categoryName) +
      "</button>";
  }

  return html;
}

renderProductCards(products) {
  if (products.length === 0) {
    return this.renderProductsEmpty("No products found");
  }

  var html = "";

  for (var i = 0; i < products.length; i++) {
    var nutrition = this.getProductNutrition(products[i]);
    var nutriScore = this.getProductNutriScore(products[i]).toString().toLowerCase();
    var novaGroup = this.getProductNovaGroup(products[i]);
    var nutriScoreColor = this.getNutriScoreColor(nutriScore);
    var novaColor = this.getNovaColor(novaGroup);

    var novaHtml = "";

    if (novaGroup !== "") {
      novaHtml =
        '<div class="absolute top-3 right-3 ' +
        novaColor +
        ' text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center" title="NOVA ' +
        this.escapeHtml(novaGroup) +
        '">' +
        this.escapeHtml(novaGroup) +
        "</div>";
    }

    html +=
      '<div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-index="' +
      i +
      '">' +
      '<div class="relative h-48 bg-gray-100 flex items-center justify-center overflow-hidden">' +
      this.renderProductImage(
        products[i],
        "w-full h-full object-contain group-hover:scale-110 transition-transform duration-300",
        "w-20 h-20 rounded-2xl bg-gray-200 flex items-center justify-center text-gray-400 text-3xl"
      ) +
      '<div class="absolute top-3 left-3 ' +
      nutriScoreColor +
      ' text-white text-sm font-bold px-3 py-1.5 rounded uppercase">' +
      "NUTRI-SCORE " +
      this.escapeHtml(nutriScore.toUpperCase()) +
      "</div>" +
      novaHtml +
      "</div>" +
      '<div class="p-4">' +
      '<p class="text-sm text-emerald-600 font-semibold mb-1 truncate">' +
      this.escapeHtml(this.getProductBrand(products[i])) +
      "</p>" +
      '<h3 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-emerald-600 transition-colors">' +
      this.escapeHtml(this.getProductName(products[i])) +
      "</h3>" +
      '<div class="flex items-center gap-3 text-sm text-gray-500 mb-4">' +
      '<span><i class="fa-solid fa-fire mr-1"></i>' +
      this.getNutritionNumber(nutrition.calories) +
      " kcal/100g</span>" +
      "</div>" +
      '<div class="grid grid-cols-4 gap-2 text-center">' +
      '<div class="bg-emerald-50 rounded-lg p-2">' +
      '<p class="text-sm font-bold text-emerald-700">' +
      this.getNutritionNumber(nutrition.protein) +
      "g</p>" +
      '<p class="text-xs text-gray-500">Protein</p>' +
      "</div>" +
      '<div class="bg-blue-50 rounded-lg p-2">' +
      '<p class="text-sm font-bold text-blue-700">' +
      this.getNutritionNumber(nutrition.carbs) +
      "g</p>" +
      '<p class="text-xs text-gray-500">Carbs</p>' +
      "</div>" +
      '<div class="bg-purple-50 rounded-lg p-2">' +
      '<p class="text-sm font-bold text-purple-700">' +
      this.getNutritionNumber(nutrition.fat) +
      "g</p>" +
      '<p class="text-xs text-gray-500">Fat</p>' +
      "</div>" +
      '<div class="bg-orange-50 rounded-lg p-2">' +
      '<p class="text-sm font-bold text-orange-700">' +
      this.getNutritionNumber(nutrition.sugar) +
      "g</p>" +
      '<p class="text-xs text-gray-500">Sugar</p>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";
  }

  return html;
}

renderProductDetailsModal(product) {
  var nutrition = this.getProductNutrition(product);
  var nutriScore = this.getProductNutriScore(product).toString().toLowerCase();
  var novaGroup = this.getProductNovaGroup(product);
  var nutriScoreColor = this.getNutriScoreColor(nutriScore);
  var novaColor = this.getNovaColor(novaGroup);

  return (
    '<div class="bg-white rounded-3xl p-8 text-left shadow-2xl">' +
    '<button id="close-product-modal-x" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-4xl leading-none">×</button>' +
    '<div class="flex gap-8 items-start mb-8">' +
    '<div class="w-40 h-40 rounded-3xl bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">' +
    this.renderProductImage(
      product,
      "w-full h-full object-contain",
      "text-gray-400 text-5xl"
    ) +
    "</div>" +
    '<div class="flex-1 pt-1">' +
    '<p class="text-emerald-600 font-semibold text-lg mb-1">' +
    this.escapeHtml(this.getProductBrand(product)) +
    "</p>" +
    '<h2 class="text-3xl font-bold text-gray-900 mb-5">' +
    this.escapeHtml(this.getProductName(product)) +
    "</h2>" +
    '<div class="flex flex-wrap gap-4">' +
    '<div class="bg-red-50 rounded-xl px-4 py-3 flex items-center gap-3">' +
    '<span class="' +
    nutriScoreColor +
    ' text-white font-bold text-xl w-11 h-11 rounded-lg flex items-center justify-center uppercase">' +
    this.escapeHtml(nutriScore.toUpperCase()) +
    "</span>" +
    "<div>" +
    '<p class="text-red-600 font-bold">Nutri-Score</p>' +
    '<p class="text-gray-600 text-sm">' +
    this.getNutriScoreText(nutriScore) +
    "</p>" +
    "</div>" +
    "</div>" +
    '<div class="bg-orange-50 rounded-xl px-4 py-3 flex items-center gap-3">' +
    '<span class="' +
    novaColor +
    ' text-white font-bold text-xl w-11 h-11 rounded-full flex items-center justify-center">' +
    this.escapeHtml(novaGroup || "?") +
    "</span>" +
    "<div>" +
    '<p class="text-orange-600 font-bold">NOVA</p>' +
    '<p class="text-gray-600 text-sm">' +
    this.getNovaText(novaGroup) +
    "</p>" +
    "</div>" +
    "</div>" +
    "</div>" +
    "</div>" +
    "</div>" +

    '<div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-7">' +
    '<h3 class="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">' +
    '<i class="fa-solid fa-chart-pie text-emerald-600"></i>' +
    "Nutrition Facts" +
    '<span class="text-gray-500 font-normal">(per 100g)</span>' +
    "</h3>" +
    '<div class="text-center mb-6">' +
    '<p class="text-5xl font-bold text-gray-900">' +
    this.getNutritionNumber(nutrition.calories) +
    "</p>" +
    '<p class="text-gray-500 text-lg">Calories</p>' +
    "</div>" +
    '<div class="border-t border-emerald-200 pt-5">' +
    '<div class="grid grid-cols-4 gap-5 text-center mb-6">' +
    '<div>' +
    '<div class="w-full h-2.5 bg-gray-200 rounded-full mb-3 overflow-hidden">' +
    '<div class="h-full bg-emerald-500 rounded-full" style="width:' +
    this.getNutritionWidth(nutrition.protein, 50) +
    '%"></div>' +
    "</div>" +
    '<p class="text-2xl font-bold text-emerald-600">' +
    this.getNutritionNumber(nutrition.protein) +
    "g</p>" +
    '<p class="text-gray-600">Protein</p>' +
    "</div>" +
    "<div>" +
    '<div class="w-full h-2.5 bg-gray-200 rounded-full mb-3 overflow-hidden">' +
    '<div class="h-full bg-blue-500 rounded-full" style="width:' +
    this.getNutritionWidth(nutrition.carbs, 100) +
    '%"></div>' +
    "</div>" +
    '<p class="text-2xl font-bold text-blue-600">' +
    this.getNutritionNumber(nutrition.carbs) +
    "g</p>" +
    '<p class="text-gray-600">Carbs</p>' +
    "</div>" +
    "<div>" +
    '<div class="w-full h-2.5 bg-gray-200 rounded-full mb-3 overflow-hidden">' +
    '<div class="h-full bg-purple-500 rounded-full" style="width:' +
    this.getNutritionWidth(nutrition.fat, 50) +
    '%"></div>' +
    "</div>" +
    '<p class="text-2xl font-bold text-purple-600">' +
    this.getNutritionNumber(nutrition.fat) +
    "g</p>" +
    '<p class="text-gray-600">Fat</p>' +
    "</div>" +
    "<div>" +
    '<div class="w-full h-2.5 bg-gray-200 rounded-full mb-3 overflow-hidden">' +
    '<div class="h-full bg-orange-500 rounded-full" style="width:' +
    this.getNutritionWidth(nutrition.sugar, 50) +
    '%"></div>' +
    "</div>" +
    '<p class="text-2xl font-bold text-orange-600">' +
    this.getNutritionNumber(nutrition.sugar) +
    "g</p>" +
    '<p class="text-gray-600">Sugar</p>' +
    "</div>" +
    "</div>" +
    '<div class="grid grid-cols-3 gap-5 text-center border-t border-emerald-200 pt-5">' +
    "<div>" +
    '<p class="text-lg font-bold text-gray-900">' +
    this.getNutritionNumber(nutrition.saturatedFat) +
    "g</p>" +
    '<p class="text-gray-600">Saturated Fat</p>' +
    "</div>" +
    "<div>" +
    '<p class="text-lg font-bold text-gray-900">' +
    this.getNutritionNumber(nutrition.fiber) +
    "g</p>" +
    '<p class="text-gray-600">Fiber</p>' +
    "</div>" +
    "<div>" +
    '<p class="text-lg font-bold text-gray-900">' +
    this.getNutritionNumber(nutrition.salt) +
    "g</p>" +
    '<p class="text-gray-600">Salt</p>' +
    "</div>" +
    "</div>" +
    "</div>" +
    "</div>" +

    '<div class="grid grid-cols-2 gap-4">' +
    '<button id="confirm-log-product" class="h-16 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-semibold text-white text-lg transition-all">' +
    '<i class="fa-solid fa-plus mr-2"></i>' +
    "Log This Food" +
    "</button>" +
    '<button id="cancel-log-product" class="h-16 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold text-gray-700 text-lg transition-all">' +
    "Close" +
    "</button>" +
    "</div>" +
    "</div>"
  );
}

renderProductsEmpty(message) {
  return (
    '<div class="col-span-4 flex flex-col items-center justify-center py-12 text-center">' +
    '<div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">' +
    '<i class="fa-solid fa-box-open text-gray-400 text-2xl"></i>' +
    "</div>" +
    '<p class="text-gray-500 text-lg">' +
    message +
    "</p>" +
    "</div>"
  );
}

  renderMealDetails(meal, nutritionData) {
    var ingredients = this.getIngredients(meal);
    var safeNutritionData = this.getSafeNutritionData(nutritionData);
    var nutrition = safeNutritionData.perServing;
    var totals = safeNutritionData.totals;
    var servings = safeNutritionData.servings || 4;
    var videoUrl = this.getYoutubeEmbed(meal.strYoutube);

    var ingredientsHtml = "";

    for (var i = 0; i < ingredients.length; i++) {
      ingredientsHtml +=
        '<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">' +
        '<input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />' +
        '<span class="text-gray-700">' +
        '<span class="font-medium text-gray-900">' +
        this.escapeHtml(ingredients[i].measure) +
        "</span> " +
        this.escapeHtml(ingredients[i].name) +
        "</span>" +
        "</div>";
    }

    var steps = this.getInstructionSteps(meal.strInstructions);
    var stepsHtml = "";

    for (var j = 0; j < steps.length; j++) {
      stepsHtml +=
        '<div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">' +
        '<div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">' +
        (j + 1) +
        "</div>" +
        '<p class="text-gray-700 leading-relaxed pt-2">' +
        this.escapeHtml(steps[j]) +
        "</p>" +
        "</div>";
    }

    var videoHtml =
      '<div class="bg-gray-100 rounded-xl p-6 text-center text-gray-500">No video available</div>';

    if (videoUrl !== "") {
      videoHtml =
        '<div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">' +
        '<iframe src="' +
        videoUrl +
        '" class="absolute inset-0 w-full h-full" frameborder="0" allowfullscreen></iframe>' +
        "</div>";
    }

    return (
      '<div class="max-w-7xl mx-auto">' +
      '<button id="back-to-meals-btn" class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">' +
      '<i class="fa-solid fa-arrow-left"></i>' +
      "<span>Back to Recipes</span>" +
      "</button>" +
      '<div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">' +
      '<div class="relative h-80 md:h-96">' +
      '<img src="' +
      meal.strMealThumb +
      '" alt="' +
      this.escapeHtml(meal.strMeal) +
      '" class="w-full h-full object-cover" />' +
      '<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>' +
      '<div class="absolute bottom-0 left-0 right-0 p-8">' +
      '<div class="flex items-center gap-3 mb-3">' +
      '<span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">' +
      this.escapeHtml(meal.strCategory || "Recipe") +
      "</span>" +
      '<span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">' +
      this.escapeHtml(meal.strArea || "International") +
      "</span>" +
      "</div>" +
      '<h1 class="text-3xl md:text-4xl font-bold text-white mb-2">' +
      this.escapeHtml(meal.strMeal) +
      "</h1>" +
      '<div class="flex items-center gap-6 text-white/90">' +
      '<span class="flex items-center gap-2"><i class="fa-solid fa-clock"></i><span>30 min</span></span>' +
      '<span class="flex items-center gap-2"><i class="fa-solid fa-utensils"></i><span>' +
      servings +
      " servings</span></span>" +
      '<span class="flex items-center gap-2"><i class="fa-solid fa-fire"></i><span>' +
      this.getNutritionNumber(nutrition.calories) +
      " cal/serving</span></span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="flex flex-wrap gap-3 mb-8">' +
      '<button id="log-meal-btn" class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all" data-meal-id="' +
      meal.idMeal +
      '">' +
      '<i class="fa-solid fa-clipboard-list"></i>' +
      "<span>Log This Meal</span>" +
      "</button>" +
      "</div>" +
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">' +
      '<div class="lg:col-span-2 space-y-8">' +
      '<div class="bg-white rounded-2xl shadow-lg p-6">' +
      '<h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">' +
      '<i class="fa-solid fa-list-check text-emerald-600"></i>' +
      "Ingredients" +
      '<span class="text-sm font-normal text-gray-500 ml-auto">' +
      ingredients.length +
      " items</span>" +
      "</h2>" +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
      ingredientsHtml +
      "</div>" +
      "</div>" +
      '<div class="bg-white rounded-2xl shadow-lg p-6">' +
      '<h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">' +
      '<i class="fa-solid fa-shoe-prints text-emerald-600"></i>' +
      "Instructions" +
      "</h2>" +
      '<div class="space-y-4">' +
      stepsHtml +
      "</div>" +
      "</div>" +
      '<div class="bg-white rounded-2xl shadow-lg p-6">' +
      '<h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">' +
      '<i class="fa-solid fa-video text-red-500"></i>' +
      "Video Tutorial" +
      "</h2>" +
      videoHtml +
      "</div>" +
      "</div>" +
      '<div class="space-y-6">' +
      '<div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">' +
      '<h2 class="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">' +
      '<i class="fa-solid fa-chart-pie text-emerald-600"></i>' +
      "Nutrition Facts" +
      "</h2>" +
      '<p class="text-gray-500 mb-4">Per serving</p>' +
      '<div class="bg-emerald-50 rounded-xl p-6 text-center mb-6">' +
      '<p class="text-gray-600 text-sm">Calories per serving</p>' +
      '<p class="text-4xl font-bold text-emerald-600">' +
      this.getNutritionNumber(nutrition.calories) +
      "</p>" +
      '<p class="text-sm text-gray-500">Total: ' +
      this.getNutritionNumber(totals.calories) +
      " cal</p>" +
      "</div>" +
      '<div class="space-y-5">' +
      this.renderNutritionLine("Protein", nutrition.protein, "g", "#10b981", 50) +
      this.renderNutritionLine("Carbs", nutrition.carbs, "g", "#3b82f6", 250) +
      this.renderNutritionLine("Fat", nutrition.fat, "g", "#a855f7", 65) +
      this.renderNutritionLine("Fiber", nutrition.fiber, "g", "#f97316", 35) +
      this.renderNutritionLine("Sugar", nutrition.sugar, "g", "#ec4899", 50) +
      this.renderNutritionLine("Saturated Fat", nutrition.saturatedFat, "g", "#ef4444", 25) +
      "</div>" +
      '<div class="border-t border-gray-200 mt-6 pt-5">' +
      '<h3 class="font-semibold text-gray-900 mb-4">Other</h3>' +
      '<div class="flex items-center justify-between text-sm text-gray-600">' +
      "<span>Cholesterol</span>" +
      "<strong>" +
      this.getNutritionNumber(nutrition.cholesterol) +
      "mg</strong>" +
      "</div>" +
      '<div class="flex items-center justify-between text-sm text-gray-600 mt-3">' +
      "<span>Sodium</span>" +
      "<strong>" +
      this.getNutritionNumber(nutrition.sodium) +
      "mg</strong>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>"
    );
  }
}