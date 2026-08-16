export default class AppState {
  constructor() {
    this.storageKey = "nutriPlanFoodLog";

    this.dailyGoals = {
      calories: 2000,
      protein: 50,
      carbs: 250,
      fat: 65
    };
  }

  getTodayDate() {
    var today = new Date();
    return today.toISOString().split("T")[0];
  }

  getCurrentTime() {
    var now = new Date();

    return now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  getFoodLog() {
    var savedLog = localStorage.getItem(this.storageKey);

    if (savedLog === null) {
      return [];
    }

    try {
      return JSON.parse(savedLog);
    } catch (error) {
      return [];
    }
  }

  saveFoodLog(foodLog) {
    localStorage.setItem(this.storageKey, JSON.stringify(foodLog));
  }

  addMeal(meal, nutritionData, servings) {
    var foodLog = this.getFoodLog();
    var perServing = nutritionData.perServing;

    var loggedMeal = {
      id: Date.now(),
      mealId: meal.idMeal,
      name: meal.strMeal,
      image: meal.strMealThumb,
      type: "Recipe",
      servings: servings,
      date: this.getTodayDate(),
      time: this.getCurrentTime(),
      calories: Math.round(perServing.calories * servings),
      protein: Math.round(perServing.protein * servings),
      carbs: Math.round(perServing.carbs * servings),
      fat: Math.round(perServing.fat * servings),
      fiber: Math.round(perServing.fiber * servings),
      sugar: Math.round(perServing.sugar * servings),
      saturatedFat: Math.round(perServing.saturatedFat * servings),
      cholesterol: Math.round(perServing.cholesterol * servings),
      sodium: Math.round(perServing.sodium * servings)
    };

    foodLog.push(loggedMeal);
    this.saveFoodLog(foodLog);

    return loggedMeal;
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
      0
  };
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

addProduct(product, servings) {
  var foodLog = this.getFoodLog();
  var nutrition = this.getProductNutrition(product);

  var loggedProduct = {
    id: Date.now(),
    productCode: product.code || product.barcode || product.id || "",
    name: this.getProductName(product),
    image: this.getProductImage(product),
    type: "Product",
    servings: servings,
    date: this.getTodayDate(),
    time: this.getCurrentTime(),
    calories: Math.round(Number(nutrition.calories) * servings),
    protein: Math.round(Number(nutrition.protein) * servings),
    carbs: Math.round(Number(nutrition.carbs) * servings),
    fat: Math.round(Number(nutrition.fat) * servings),
    sugar: Math.round(Number(nutrition.sugar) * servings)
  };

  foodLog.push(loggedProduct);
  this.saveFoodLog(foodLog);

  return loggedProduct;
}

  getTodayItems() {
    var foodLog = this.getFoodLog();
    var today = this.getTodayDate();

    return foodLog.filter(item => item.date === today);
  }

  getTodayTotals() {
    var todayItems = this.getTodayItems();

    var totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0
    };

    for (var i = 0; i < todayItems.length; i++) {
      totals.calories += todayItems[i].calories;
      totals.protein += todayItems[i].protein;
      totals.carbs += todayItems[i].carbs;
      totals.fat += todayItems[i].fat;
    }

    return totals;
  }

  deleteItem(itemId) {
    var foodLog = this.getFoodLog();

    var updatedLog = foodLog.filter(item => item.id !== itemId);

    this.saveFoodLog(updatedLog);
  }

  clearTodayLog() {
    var foodLog = this.getFoodLog();
    var today = this.getTodayDate();

    var updatedLog = foodLog.filter(item => item.date !== today);

    this.saveFoodLog(updatedLog);
  }

  getWeeklyData() {
    var foodLog = this.getFoodLog();
    var weekDays = [];

    for (var i = 6; i >= 0; i--) {
      var date = new Date();
      date.setDate(date.getDate() - i);

      var dateKey = date.toISOString().split("T")[0];

      var dayItems = foodLog.filter(item => item.date === dateKey);

      var totalCalories = 0;

      for (var j = 0; j < dayItems.length; j++) {
        totalCalories += dayItems[j].calories;
      }

      weekDays.push({
        dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
        dayNumber: date.getDate(),
        date: dateKey,
        calories: totalCalories,
        items: dayItems.length,
        isToday: dateKey === this.getTodayDate()
      });
    }

    return weekDays;
  }

  getWeeklyAverage() {
    var weeklyData = this.getWeeklyData();
    var totalCalories = 0;

    for (var i = 0; i < weeklyData.length; i++) {
      totalCalories += weeklyData[i].calories;
    }

    return Math.round(totalCalories / 7);
  }

  getTotalItemsThisWeek() {
    var weeklyData = this.getWeeklyData();
    var totalItems = 0;

    for (var i = 0; i < weeklyData.length; i++) {
      totalItems += weeklyData[i].items;
    }

    return totalItems;
  }

  getDaysOnGoal() {
    var weeklyData = this.getWeeklyData();
    var daysOnGoal = 0;

    for (var i = 0; i < weeklyData.length; i++) {
      if (
        weeklyData[i].calories > 0 &&
        weeklyData[i].calories <= this.dailyGoals.calories
      ) {
        daysOnGoal++;
      }
    }

    return daysOnGoal;
  }
}