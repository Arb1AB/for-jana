import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUIState } from "../state/uiState";
import { STR } from "../i18n";
import { getMealById, getIngredients } from "../state/dataStore"; // ✅ added getIngredients
import RippleButton from "../components/RippleButton";
import { motion } from "framer-motion";

export default function ProcessPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useUIState();
  const t = STR[lang];

  const meal = getMealById(id);
  const allIngredients = getIngredients(); // ✅ added

  if (!meal) {
    return (
      <div className="section">
        <div className="section-title">⚠️ {t.notFound || "Meal not found"}</div>
        <RippleButton onClick={() => navigate(-1)}>⬅ Back</RippleButton>
      </div>
    );
  }

  return (
    <div className="section" style={{ marginTop: 12 }}>
      <div className="section-title" style={{ display: "flex", justifyContent: "space-between" }}>
        <span>👩‍🍳 {meal.name[lang]}</span>
        <RippleButton onClick={() => navigate(-1)}>⬅ {t.back || "Back"}</RippleButton>
      </div>

      <div className="section-body">
        <h4 style={{ marginBottom: 6 }}>{t.ingredients || "Ingredients"}:</h4>
        <ul style={{ marginBottom: 16, paddingLeft: 20 }}>
          {meal.ingredients.map((i, idx) => {
            const ingInfo = allIngredients.find((x) => x.id === i.id);
            const name = ingInfo ? ingInfo.name[lang] : i.id;
            const unit = ingInfo ? ingInfo.unit : i.unit || "";
            return (
              <li key={idx}>
                {name} — {i.amount} {unit}
              </li>
            );
          })}
        </ul>

        <h4 style={{ marginBottom: 6 }}>{t.steps || "Steps"}:</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {/* ✅ Fix: use meal.steps[lang] (array) instead of meal.steps (object) */}
          {meal.steps[lang].map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              style={{
                padding: 12,
                background: "rgba(255,255,255,.03)",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 10
              }}
            >
              <strong>Step {idx + 1}</strong>: {s}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
