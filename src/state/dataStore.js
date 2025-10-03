// src/state/dataStore.js
// Holds all meals, ingredients, and cooking history in localStorage.

import { addToShop } from "../pages/Home";  // ✅ import shopping helper
import { PRESET_MEALS } from "../data/mealsData";
const STORE_KEY = "fj_data_v1";

// --- Default Ingredients ---
const baseIngredients = [
  { id: "yogurt", name: { en: "Yogurt", mk: "Јогурт" }, amount: 0, unit: "g" },
  { id: "granola", name: { en: "Granola", mk: "Гранола" }, amount: 0, unit: "g" },
  { id: "banana", name: { en: "Banana", mk: "Банана" }, amount: 0, unit: "pcs" },
  { id: "peanut_butter", name: { en: "Peanut Butter", mk: "Путер од кикирики" }, amount: 0, unit: "g" },
  { id: "muesli", name: { en: "Muesli/Oats", mk: "Мусли/Овес" }, amount: 0, unit: "g" },
  { id: "milk", name: { en: "Milk", mk: "Млеко" }, amount: 0, unit: "ml" },
  { id: "eggs", name: { en: "Eggs", mk: "Јајца" }, amount: 0, unit: "pcs" },
  { id: "tortilla", name: { en: "Tortilla", mk: "Тортиља" }, amount: 0, unit: "pcs" },
  { id: "cheese", name: { en: "Light Cheese", mk: "Лесно сирење" }, amount: 0, unit: "g" },
  { id: "tomato", name: { en: "Tomato", mk: "Домат" }, amount: 0, unit: "pcs" },
  { id: "cucumber", name: { en: "Cucumber", mk: "Краставица" }, amount: 0, unit: "pcs" },
  { id: "oliveoil", name: { en: "Olive oil", mk: "Маслиново масло" }, amount: 0, unit: "g" },
  { id: "carrot", name: { en: "Carrot", mk: "Морков" }, amount: 0, unit: "pcs" },
  { id: "greenbeans", name: { en: "Green beans", mk: "Зелени гравчиња" }, amount: 0, unit: "g" },
  { id: "rice", name: { en: "White rice", mk: "Бел ориз" }, amount: 0, unit: "g" },
  { id: "chicken", name: { en: "Chicken breast", mk: "Пилешки гради" }, amount: 0, unit: "g" },
  { id: "beef", name: { en: "Ground beef", mk: "Мелено говедско" }, amount: 0, unit: "g" },
  { id: "salmon", name: { en: "Salmon", mk: "Лосос" }, amount: 0, unit: "g" },
  { id: "pork", name: { en: "Pork", mk: "Свинско" }, amount: 0, unit: "g" },
  { id: "fish", name: { en: "Fish", mk: "Риба" }, amount: 0, unit: "g" },
  { id: "tuna", name: { en: "Tuna", mk: "Туна" }, amount: 0, unit: "g" },
  { id: "cream", name: { en: "Cooking cream", mk: "Павлака за готвење" }, amount: 0, unit: "ml" },
  { id: "lightcreamcheese", name: { en: "Creamy cheese", mk: "Крем сирење" }, amount: 0, unit: "g" },
  { id: "bacon", name: { en: "Bacon", mk: "Сланина" }, amount: 0, unit: "g" },
  { id: "mushrooms", name: { en: "Mushrooms", mk: "Печурки" }, amount: 0, unit: "g" },
  { id: "onion", name: { en: "Onion", mk: "Кромид" }, amount: 0, unit: "pcs" },
  { id: "potatoes", name: { en: "Potatoes", mk: "Компири" }, amount: 0, unit: "g" },
  { id: "corn", name: { en: "Corn", mk: "Пченка" }, amount: 0, unit: "g" },
  { id: "beans", name: { en: "Beans", mk: "Грав" }, amount: 0, unit: "g" },
  { id: "water", name: { en: "Water", mk: "Вода" }, amount: 0, unit: "ml" },
  { id: "oregano", name: { en: "Oregano", mk: "Оригано" }, amount: 0, unit: "g" },
  { id: "garlicpowder", name: { en: "Garlic Powder", mk: "Лук во прав" }, amount: 0, unit: "g" },
  { id: "wholebread", name: { en: "Whole Grain Bread", mk: "Црн леб" }, amount: 0, unit: "pcs" },
  { id: "cottage_cheese", name: { en: "Cottage Cheese", mk: "Сирење со ниска масленост" }, amount: 0, unit: "g" },
  { id: "frozen_fruit", name: { en: "Frozen Fruit", mk: "Замрзнато овошје" }, amount: 0, unit: "g" },
  { id: "rice_cakes", name: { en: "Rice Cakes", mk: "Оризови крекери" }, amount: 0, unit: "pcs" },
  { id: "cream_cheese", name: { en: "Cream Cheese", mk: "Крем сирење" }, amount: 0, unit: "g" },
  { id: "light_cheese", name: { en: "Light Cheese", mk: "Лесно сирење" }, amount: 0, unit: "g" },
  { id: "crackers", name: { en: "Crackers", mk: "Крекери" }, amount: 0, unit: "pcs" },
  { id: "nuts", name: { en: "Nuts / Seeds", mk: "Јатки / Семки" }, amount: 0, unit: "g" },
];

// --- Meals ---
const baseMeals = PRESET_MEALS; // ✅ use mealsData.js (snacks already removed)

// --- Load / Save ---
function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {
      ingredients: baseIngredients,
      meals: baseMeals,
      cookedHistory: [],
    };
  } catch {
    return { ingredients: baseIngredients, meals: baseMeals, cookedHistory: [] };
  }
}
function saveStore(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

let store = loadStore();

// --- INGREDIENTS ---
export function getIngredients() {
  return store.ingredients;
}

export function addIngredientStock(id, amount) {
  const ing = store.ingredients.find((i) => i.id === id);
  if (ing) ing.amount += amount;
  saveStore(store);
}

// ✅ Add a brand-new ingredient
export function addNewIngredient(nameEn, nameMk, unit = "g") {
  const newIngredient = {
    id: nameEn.toLowerCase().replace(/\s+/g, "_") + "_" + Date.now(),
    name: { en: nameEn, mk: nameMk || nameEn },
    amount: 0,
    unit,
  };
  store.ingredients.push(newIngredient);
  saveStore(store);
  return newIngredient;
}

// ✅ Update ingredient details (name/unit)
export function updateIngredient(id, nameEn, nameMk, unit) {
  const ing = store.ingredients.find((i) => i.id === id);
  if (ing) {
    ing.name = { en: nameEn, mk: nameMk || nameEn };
    ing.unit = unit || ing.unit;
    saveStore(store);
    return ing;
  }
  return null;
}

// ✅ Delete ingredient and remove from meals if used
export function deleteIngredient(id) {
  const usedMeals = store.meals.filter((meal) =>
    meal.ingredients.some((i) => i.id === id)
  );

  if (usedMeals.length > 0) {
    const mealNames = usedMeals.map((m) => m.name.en).join(", ");
    const confirmDelete = window.confirm(
      `⚠️ This ingredient is used in these meals: ${mealNames}. Do you want to delete it anyway?`
    );

    if (!confirmDelete) {
      return false;
    }

    store.meals = store.meals.map((meal) => ({
      ...meal,
      ingredients: meal.ingredients.filter((i) => i.id !== id),
    }));
  }

  const before = store.ingredients.length;
  store.ingredients = store.ingredients.filter((i) => i.id !== id);
  saveStore(store);
  return store.ingredients.length < before;
}

// --- MEALS ---
export function getMeals(period) {
  return store.meals.filter((m) => m.category === period);
}

export function getMealById(id) {
  return store.meals.find((m) => m.id === id);
}

// --- COOKING ---
export function getCookedByDate(date = new Date()) {
  const d = date.toISOString().slice(0, 10);
  return store.cookedHistory.filter((c) => c.date === d);
}

export function cookMeal(id) {
  const meal = getMealById(id);
  if (!meal) return;

  meal.ingredients.forEach((i) => {
    const ing = store.ingredients.find((x) => x.id === i.id);
    if (ing) {
      ing.amount = Math.max(0, ing.amount - i.amount);
    }
  });

  store.cookedHistory.push({
    mealId: id,
    date: new Date().toISOString().slice(0, 10),
    at: Date.now(),
  });

  saveStore(store);
}

export function uncookMeal(id) {
  store.cookedHistory = store.cookedHistory.filter((c) => c.mealId !== id);
  saveStore(store);
}
export function deleteMeal(id) {
  store.meals = store.meals.filter((m) => m.id !== id);
  saveStore(store);
}

export function updateMeal(id, updatedMeal) {
  const idx = store.meals.findIndex((m) => m.id === id);
  if (idx !== -1) {
    store.meals[idx] = { ...store.meals[idx], ...updatedMeal };
    saveStore(store);
  }
}
export function getCookedByMonth() {
  const grouped = {};
  store.cookedHistory.forEach((c) => {
    const [year, month] = c.date.split("-");
    const key = `${year}-${month}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(c);
  });

  const formatted = {};
  Object.entries(grouped).forEach(([key, meals]) => {
    const [y, m] = key.split("-");
    const date = new Date(y, parseInt(m) - 1);
    const monthName = date.toLocaleString("en-US", { month: "long" });
    const label = `${monthName} ${y}`;
    formatted[label] = meals;
  });

  return formatted;
}

// --- RESET ---
export function resetStore() {
  localStorage.removeItem(STORE_KEY);
  store = loadStore();
}

// --- CUSTOM ADDITIONS --- ✅
export function addCustomMeal(period, meal) {
  const newMeal = {
    id: `custom-${Date.now()}`,
    category: period,
    name: meal.name,
    ingredients: meal.ingredients,
    steps: meal.steps,
  };

  store.meals.push(newMeal);
  saveStore(store);
}

export function addCustomIngredient(ingredient) {
  const exists = store.ingredients.find((i) => i.id === ingredient.id);
  if (!exists) {
    store.ingredients.push({
      id: ingredient.id,
      name: ingredient.name,
      amount: 0,
      unit: ingredient.unit,
    });
    saveStore(store);
  }
}

// --- HELPERS ---
export function formatDateTime(date) {
  if (!(date instanceof Date)) date = new Date(date);
  const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const dmy = date
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    })
    .replace(/\//g, ".");
  return `${time} — ${dmy}`;
}
