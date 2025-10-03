// src/pages/Home.js
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RippleButton from "../components/RippleButton";
import { STR } from "../i18n";
import { useUIState } from "../state/uiState";
import {
  getCookedByDate,
  getMealById,
  addIngredientStock,
  resetStore,
  uncookMeal,
  formatDateTime,   // ✅ import helper
} from "../state/dataStore";

// --- SHOPPING LIST STORAGE ---
const SHOP_KEY = "fj_shop_v1";

function loadShop() {
  try {
    const all = JSON.parse(localStorage.getItem(SHOP_KEY)) || [];
    const now = Date.now();
    return all.filter((i) => now - i.addedAt < 24 * 60 * 60 * 1000);
  } catch {
    return [];
  }
}
function saveShop(list) {
  localStorage.setItem(SHOP_KEY, JSON.stringify(list));
}

// --- normalize ingredient before saving ---
function normalizeIngredient(ingredient) {
  return {
    id: ingredient.id || `ing-${Date.now()}`,
    name:
      typeof ingredient.name === "object"
        ? ingredient.name
        : { en: ingredient.name || "Unknown", mk: ingredient.name || "Непознато" },
    amount: ingredient.amount || 1,
    unit: ingredient.unit || "g",
    addedAt: Date.now(),
  };
}

export function addToShop(ingredient) {
  const all = loadShop();
  const normalized = normalizeIngredient(ingredient);
  all.push(normalized);
  saveShop(all);
}

export function removeFromShop(id) {
  saveShop(loadShop().filter((i) => i.id !== id));
}

export default function Home() {
  const { lang } = useUIState();
  const t = STR[lang];

  const [shop, setShop] = useState(loadShop());
  const [meals, setMeals] = useState(() =>
    getCookedByDate()
      .map((c) => ({
        when: new Date(c.at),
        meal: getMealById(c.mealId),
        at: c.at,
      }))
      .sort((a, b) => b.at - a.at) // ✅ sort newest first
  );

  useEffect(() => {
    const id = setInterval(() => setShop(loadShop()), 30000);
    return () => clearInterval(id);
  }, []);

  const confirmBuy = (item, yes) => {
    if (yes) addIngredientStock(item.id, item.amount);
    removeFromShop(item.id);
    setShop(loadShop());
  };

  return (
    <div className="home-grid">
      {/* --- Meals cooked today --- */}
      <motion.section
        className="section"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="section-title">
          <span>🍳 {t.todaysMeals}</span>
        </div>
        <div className="section-body">
          <AnimatePresence>
            {meals.length === 0 ? (
              <div className="row">
                <div className="small">{t.noMealsYet}</div>
              </div>
            ) : (
              meals.map(({ meal, when }) => (
                <motion.div
                  key={meal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="row"
                  style={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <div>
                    <div>{meal?.name?.[lang]}</div>
                    <div className="small">
                      {formatDateTime(when)} —{" "}
                      {meal?.category
                        ? meal.category.charAt(0).toUpperCase() + meal.category.slice(1)
                        : ""}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <RippleButton
                      onClick={() => (window.location.href = `/process/${meal.id}`)}
                    >
                      {t.viewProcess}
                    </RippleButton>
                    <RippleButton
                      onClick={() => {
                        uncookMeal(meal.id);
                        setMeals(
                          getCookedByDate()
                            .map((c) => ({
                              when: new Date(c.at),
                              meal: getMealById(c.mealId),
                              at: c.at,
                            }))
                            .sort((a, b) => b.at - a.at)
                        );
                      }}
                    >
                      Uncook
                    </RippleButton>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* --- Shopping List --- */}
      <motion.section
        className="section"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="section-title">
          <span>🛒 {t.shoppingList}</span>
          <span className="small pill">{shop.length}</span>
        </div>
        <div className="section-body">
          <AnimatePresence>
            {shop.length === 0 ? (
              <div className="row">
                <div className="small">{t.emptyShop}</div>
              </div>
            ) : (
              shop.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="row"
                  style={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div>{item.name ? item.name[lang] || item.name.en || item.name.mk : "Unknown"}</div>
                  </div>

                  {/* Editable amount + unit */}
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input
                      type="number"
                      defaultValue={item.amount}
                      min="1"
                      style={{
                        width: 80,
                        padding: 4,
                        borderRadius: 6,
                        border: "1px solid rgba(255,255,255,.2)",
                        background: "rgba(255,255,255,.05)",
                        color: "white",
                        textAlign: "center",
                      }}
                      onChange={(e) => {
                        const updated = [...shop];
                        updated[index].amount = parseFloat(e.target.value) || item.amount;
                        saveShop(updated);
                        setShop(updated);
                      }}
                    />
                    <select
                      value={item.unit || "g"}
                      onChange={(e) => {
                        const updated = [...shop];
                        updated[index].unit = e.target.value;
                        saveShop(updated);
                        setShop(updated);
                      }}
                      style={{
                        padding: 4,
                        borderRadius: 6,
                        border: "1px solid rgba(255,255,255,.2)",
                        background: "rgba(255,255,255,.05)",
                        color: "white",
                      }}
                    >
                      <option value="g">g</option>
                      <option value="ml">ml</option>
                      <option value="pcs">pcs</option>
                    </select>
                  </div>

                  <div style={{ display: "flex", gap: 6 }}>
                    <RippleButton onClick={() => confirmBuy(item, true)}>YES</RippleButton>
                    <RippleButton onClick={() => confirmBuy(item, false)}>NO</RippleButton>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* --- Reset Button (DEV only) --- */}
      {false && process.env.NODE_ENV === "development" && (
        <motion.section
          className="section"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="section-title">
            <span>⚙️ Debug Tools</span>
          </div>
          <div className="section-body">
            <RippleButton
              className="glow"
              onClick={() => {
                resetStore();
                console.log("✅ Store reset to PRESET_MEALS + PRESET_INGREDIENTS");
                window.location.reload();
              }}
            >
              🔄 Reset Meals Data
            </RippleButton>
          </div>
        </motion.section>
      )}
    </div>
  );
}
