// src/pages/IngredientsPage.js
import React, { useState } from "react";
import { STR } from "../i18n";
import { useUIState } from "../state/uiState";
import {
  getIngredients,
  addIngredientStock,
  addNewIngredient,
  updateIngredient,
  deleteIngredient,
} from "../state/dataStore";
import { addToShop } from "./Home"; // import shopping list helper
import RippleButton from "../components/RippleButton";

export default function IngredientsPage() {
  const { lang } = useUIState();
  const t = STR[lang];

  const [ingredients, setIngredients] = useState(getIngredients());
  const [inputValues, setInputValues] = useState({});
  const [unitValues, setUnitValues] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newIng, setNewIng] = useState({ en: "", mk: "", unit: "g" });

  const handleChange = (id, value) => {
    setInputValues({ ...inputValues, [id]: value });
  };

  const handleUnitChange = (id, value) => {
    setUnitValues({ ...unitValues, [id]: value });
  };

  const handleAdd = (id) => {
    const value = parseFloat(inputValues[id]);
    const unit = unitValues[id] || ingredients.find((i) => i.id === id)?.unit || "g";
    if (!isNaN(value) && value > 0) {
      addIngredientStock(id, value);
      updateIngredient(
        id,
        ingredients.find((i) => i.id === id)?.name.en,
        ingredients.find((i) => i.id === id)?.name.mk,
        unit
      );
      setIngredients([...getIngredients()]);
      setInputValues({ ...inputValues, [id]: "" });
    }
  };

  const handleConsume = (id) => {
    const value = parseFloat(inputValues[id]);
    const unit = unitValues[id] || ingredients.find((i) => i.id === id)?.unit || "g";
    if (!isNaN(value) && value > 0) {
      addIngredientStock(id, -value); // subtract stock
      updateIngredient(
        id,
        ingredients.find((i) => i.id === id)?.name.en,
        ingredients.find((i) => i.id === id)?.name.mk,
        unit
      );
      setIngredients([...getIngredients()]);
      setInputValues({ ...inputValues, [id]: "" });
    }
  };

  const handleAddToShop = (ingredient) => {
    addToShop({
      id: ingredient.id,
      name:
        typeof ingredient.name === "object"
          ? ingredient.name
          : { en: ingredient.name || "Unknown", mk: ingredient.name || "Непознато" },
      amount: ingredient.amount > 0 ? ingredient.amount : 1,
      unit: ingredient.unit || "g",
    });
  };

  const handleDeleteIngredient = (id) => {
    const success = deleteIngredient(id);
    if (success) {
      setIngredients([...getIngredients()]);
    }
  };

  const handleAddNewIngredient = () => {
    if (!newIng.en.trim()) return;
    addNewIngredient(newIng.en, newIng.mk, newIng.unit);
    setIngredients([...getIngredients()]);
    setNewIng({ en: "", mk: "", unit: "g" });
    setShowAddForm(false);
  };

  // ✅ ADD ALL INGREDIENTS TO SHOPPING LIST
  const handleAddAllToShop = () => {
    ingredients.forEach((ingredient) => {
      addToShop({
        id: ingredient.id,
        name: ingredient.name,
        amount: ingredient.amount > 0 ? ingredient.amount : 1,
        unit: ingredient.unit || "g",
      });
    });
    alert("🛒 All ingredients added to shopping list!");
  };

  return (
    <div className="section" style={{ marginTop: 12 }}>
      <div
        className="section-title"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}
      >
        <span>📦 {t.ingredients || "Ingredients Stock"}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <RippleButton onClick={() => setShowAddForm(!showAddForm)}>
            ➕ {showAddForm ? "Close" : "Add Ingredient"}
          </RippleButton>
          <RippleButton className="glow" onClick={handleAddAllToShop}>
            🛒 ADD ALL
          </RippleButton>
        </div>
      </div>

      {showAddForm && (
        <div
          style={{
            margin: "12px 0",
            padding: 12,
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: 12,
            background: "rgba(255,255,255,.05)",
          }}
        >
          <input
            type="text"
            placeholder="English Name"
            value={newIng.en}
            onChange={(e) => setNewIng({ ...newIng, en: e.target.value })}
            style={{ marginRight: 6 }}
          />
          <input
            type="text"
            placeholder="Macedonian Name"
            value={newIng.mk}
            onChange={(e) => setNewIng({ ...newIng, mk: e.target.value })}
            style={{ marginRight: 6 }}
          />
          <select
            value={newIng.unit}
            onChange={(e) => setNewIng({ ...newIng, unit: e.target.value })}
            style={{ marginRight: 6 }}
          >
            <option value="g">g</option>
            <option value="ml">ml</option>
            <option value="pcs">pcs</option>
          </select>
          <RippleButton onClick={handleAddNewIngredient}>✅ Save</RippleButton>
        </div>
      )}

      <div className="section-body">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 12,
          }}
        >
          {ingredients.map((ing) => (
            <div
              key={ing.id}
              className="card"
              style={{
                background: "rgba(255,255,255,.03)",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 16,
                padding: 12,
              }}
            >
              <div style={{ fontWeight: 600 }}>{ing.name[lang]}</div>
              <div className="small" style={{ marginBottom: 8 }}>
                Current: <strong>{ing.amount} {ing.unit}</strong>
              </div>

              <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                <input
                  type="number"
                  value={inputValues[ing.id] || ""}
                  placeholder="Amount"
                  onChange={(e) => handleChange(ing.id, e.target.value)}
                  style={{
                    width: "100%",
                    padding: 6,
                    borderRadius: 8,
                    border: "1px solid rgba(255,255,255,.2)",
                    background: "rgba(255,255,255,.05)",
                    color: "white",
                  }}
                />
                <select
                  value={unitValues[ing.id] || ing.unit || "g"}
                  onChange={(e) => handleUnitChange(ing.id, e.target.value)}
                  style={{
                    padding: 6,
                    borderRadius: 8,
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

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <RippleButton onClick={() => handleAdd(ing.id)}>+ Add</RippleButton>
                <RippleButton onClick={() => handleConsume(ing.id)}>- Use</RippleButton>
                <RippleButton onClick={() => handleAddToShop(ing)}>🛒 Add to Shop</RippleButton>
                <RippleButton onClick={() => handleDeleteIngredient(ing.id)}>❌ Delete</RippleButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
