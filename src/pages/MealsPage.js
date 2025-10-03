// src/pages/MealsPage.js
import {
  getIngredients,
  getMeals,
  cookMeal,
  uncookMeal,
  getCookedByDate,
  addCustomMeal,
  deleteMeal,
  updateMeal,
} from "../state/dataStore";
import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUIState } from "../state/uiState";
import { STR } from "../i18n";
import RippleButton from "../components/RippleButton";
import { addToShop } from "./Home";

export default function MealsPage() {
  const { period } = useParams(); // morning | lunch | evening
  const navigate = useNavigate();
  const { lang } = useUIState();
  const t = STR[lang];

  const title =
    period === "morning"
      ? t.morning
      : period === "lunch"
      ? t.lunch
      : period === "evening"
      ? t.evening
      : t.meals;

  const meals = useMemo(() => getMeals(period), [period]);

  const [cookedMap, setCookedMap] = useState(() => {
    const today = getCookedByDate();
    const ids = new Set(today.map((x) => x.mealId));
    return ids;
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [editMealId, setEditMealId] = useState(null);
  const [newMeal, setNewMeal] = useState({
    name: { en: "", mk: "" },
    ingredients: [],
    steps: { en: [], mk: [] },
  });

  const handleCookToggle = (id) => {
    if (cookedMap.has(id)) {
      uncookMeal(id);
    } else {
      cookMeal(id);
    }
    const today = getCookedByDate();
    const ids = new Set(today.map((x) => x.mealId));
    setCookedMap(ids);
  };

  const handleAddToShop = (ingredients) => {
    const allIngredients = getIngredients();
    ingredients.forEach((ing) => {
      const base = allIngredients.find((x) => x.id === ing.id);
      if (base) {
        addToShop({
          id: ing.id,
          name: base.name,
          amount: ing.amount,
          unit: base.unit || "",
        });
      }
    });
    alert("✅ Ingredients added to shopping list!");
  };

  const handleDeleteMeal = (id) => {
    if (window.confirm("❌ Are you sure you want to delete this meal?")) {
      deleteMeal(id);
      window.location.reload();
    }
  };

  const handleEditMeal = (meal) => {
    setEditMealId(meal.id);
    setNewMeal({
      name: meal.name,
      ingredients: meal.ingredients,
      steps: meal.steps,
    });
    setShowAddForm(true);
  };

  const handleSaveMeal = () => {
    if (!newMeal.name.en.trim()) {
      alert("⚠️ Please enter a meal name.");
      return;
    }
    if (editMealId) {
      updateMeal(editMealId, newMeal);
    } else {
      addCustomMeal(period, newMeal);
    }
    setNewMeal({ name: { en: "", mk: "" }, ingredients: [], steps: { en: [], mk: [] } });
    setEditMealId(null);
    setShowAddForm(false);
    window.location.reload();
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...newMeal.ingredients];
    updatedIngredients[index][field] = value;
    setNewMeal({ ...newMeal, ingredients: updatedIngredients });
  };

  const addIngredientField = () => {
    setNewMeal({
      ...newMeal,
      ingredients: [
        ...newMeal.ingredients,
        { id: "", name: { en: "", mk: "" }, amount: 0, unit: "g" },
      ],
    });
  };

  const allIngredients = getIngredients();

  return (
    <div className="section" style={{ marginTop: 12 }}>
      <div
        className="section-title"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <span>🍽️ {title}</span>
        <RippleButton onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? "Close" : "➕ Add Meal"}
        </RippleButton>
      </div>

      {showAddForm && (
        <div
          style={{
            margin: "12px 0",
            padding: 12,
            background: "rgba(255,255,255,.05)",
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: 12,
          }}
        >
          <h4>{editMealId ? "✏️ Edit Meal" : "➕ Add a new meal"}</h4>
          <input
            type="text"
            placeholder="Meal name (EN)"
            value={newMeal.name.en}
            onChange={(e) =>
              setNewMeal({ ...newMeal, name: { ...newMeal.name, en: e.target.value } })
            }
            style={{ display: "block", marginBottom: 8, width: "100%" }}
          />
          <input
            type="text"
            placeholder="Meal name (MK)"
            value={newMeal.name.mk}
            onChange={(e) =>
              setNewMeal({ ...newMeal, name: { ...newMeal.name, mk: e.target.value } })
            }
            style={{ display: "block", marginBottom: 8, width: "100%" }}
          />

          <h5>Ingredients</h5>
          {newMeal.ingredients.map((ing, idx) => {
            const isCustom = !allIngredients.find((x) => x.id === ing.id);
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: 12,
                  padding: 8,
                  border: "1px solid rgba(255,255,255,.1)",
                  borderRadius: 8,
                }}
              >
                <select
                  value={ing.id}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "custom") {
                      handleIngredientChange(idx, "id", `custom-${Date.now()}`);
                      handleIngredientChange(idx, "name", { en: "", mk: "" });
                    } else {
                      const chosen = allIngredients.find((x) => x.id === value);
                      if (chosen) {
                        handleIngredientChange(idx, "id", chosen.id);
                        handleIngredientChange(idx, "name", chosen.name);
                        handleIngredientChange(idx, "unit", chosen.unit);
                      }
                    }
                  }}
                >
                  <option value="">-- Select Ingredient --</option>
                  {allIngredients.map((base) => (
                    <option key={base.id} value={base.id}>
                      {base.name[lang]}
                    </option>
                  ))}
                  <option value="custom">➕ Custom Ingredient</option>
                </select>

                {isCustom && (
                  <>
                    <input
                      type="text"
                      placeholder="Custom Name EN"
                      value={ing.name.en}
                      onChange={(e) =>
                        handleIngredientChange(idx, "name", { ...ing.name, en: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      placeholder="Custom Name MK"
                      value={ing.name.mk}
                      onChange={(e) =>
                        handleIngredientChange(idx, "name", { ...ing.name, mk: e.target.value })
                      }
                    />
                    <input
                      type="text"
                      placeholder="Custom ID"
                      value={ing.id}
                      onChange={(e) => handleIngredientChange(idx, "id", e.target.value)}
                    />
                  </>
                )}

                <input
                  type="number"
                  placeholder="Amount"
                  value={ing.amount}
                  onChange={(e) => handleIngredientChange(idx, "amount", Number(e.target.value))}
                />

                {/* ✅ Dropdown for unit */}
                <select
                  value={ing.unit}
                  onChange={(e) => handleIngredientChange(idx, "unit", e.target.value)}
                >
                  <option value="g">g</option>
                  <option value="ml">ml</option>
                  <option value="pcs">pcs</option>
                </select>
              </div>
            );
          })}
          <RippleButton onClick={addIngredientField}>➕ Add Ingredient</RippleButton>

          <h5>Steps (EN)</h5>
          <textarea
            placeholder="Steps (one per line)"
            value={newMeal.steps.en.join("\n")}
            onChange={(e) =>
              setNewMeal({
                ...newMeal,
                steps: { ...newMeal.steps, en: e.target.value.split("\n") },
              })
            }
            style={{ display: "block", marginBottom: 8, width: "100%" }}
          />
          <h5>Steps (MK)</h5>
          <textarea
            placeholder="Чекори (по еден во ред)"
            value={newMeal.steps.mk.join("\n")}
            onChange={(e) =>
              setNewMeal({
                ...newMeal,
                steps: { ...newMeal.steps, mk: e.target.value.split("\n") },
              })
            }
            style={{ display: "block", marginBottom: 8, width: "100%" }}
          />

          <RippleButton className="glow" onClick={handleSaveMeal}>
            ✅ {editMealId ? "Update Meal" : "Save Meal"}
          </RippleButton>
        </div>
      )}

      {/* Meals grid */}
      <div className="section-body">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 12,
          }}
        >
          {meals.map((m) => (
            <div
              key={m.id}
              className="card"
              style={{
                background: "rgba(255,255,255,.03)",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 16,
                padding: 12,
                boxShadow: cookedMap.has(m.id)
                  ? "0 0 12px rgba(124,58,237,.55), 0 0 24px rgba(255,77,184,.25)"
                  : "none",
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{m.name[lang]}</div>
              <div className="small" style={{ lineHeight: 1.4, marginBottom: 10 }}>
                {m.ingredients.map((ing, i) => {
                  const base = allIngredients.find((x) => x.id === ing.id);
                  return (
                    <div key={i}>
                      {base ? base.name[lang] : ing.id} — {ing.amount}{" "}
                      {ing.unit === "g" ? "g" : ing.unit === "ml" ? "ml" : "pcs"}
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <RippleButton onClick={() => handleCookToggle(m.id)}>
                  {cookedMap.has(m.id) ? "Uncook" : "Cook"}
                </RippleButton>
                <RippleButton className="glow" onClick={() => navigate(`/process/${m.id}`)}>
                  Cooking Process
                </RippleButton>
                <RippleButton onClick={() => handleAddToShop(m.ingredients)}>
                  ➕ Add to Shop
                </RippleButton>
                <RippleButton onClick={() => handleEditMeal(m)}>✏️ Edit</RippleButton>
                <RippleButton onClick={() => handleDeleteMeal(m.id)}>🗑 Delete</RippleButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
