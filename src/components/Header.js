// src/components/Header.js
import React, { useState } from "react";
import Dropdown from "./Dropdown";
import RippleButton from "./RippleButton";
import { useUIState } from "../state/uiState";
import { STR, LANGS } from "../i18n";
import { useNavigate, Link } from "react-router-dom";

export default function Header() {
  const { lang, setLang } = useUIState();
  const t = STR[lang];
  const [openMeals, setOpenMeals] = useState(false);
  const [openLang, setOpenLang] = useState(false);
  const navigate = useNavigate();

  return (
    <header
      className="header"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 12px",
      }}
    >
      {/* ✅ Title + Heart + Logo together on the far left */}
      <div
        className="header-left"
        style={{ display: "flex", alignItems: "center", gap: 10 }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          <span className="badge-heart" style={{ fontSize: "1.2rem" }}>
            {t.title} <span className="heart">💖</span>
          </span>
        </Link>
        <img
          src="/logo.jpeg"
          alt="Logo"
          style={{
            height: 40,
            width: 40,
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid white",
            boxShadow: "0 0 8px rgba(255,255,255,0.3)",
          }}
        />
      </div>

      {/* ✅ Controls stay on the right */}
      <div
        className="header-controls"
        style={{ display: "flex", alignItems: "center", gap: 12 }}
      >
        {/* Meals */}
        <div className="menu">
          <RippleButton onClick={() => setOpenMeals((v) => !v)}>
            {t.meals}
          </RippleButton>
          <Dropdown
            open={openMeals}
            onClose={() => setOpenMeals(false)}
            items={[
              { label: t.morning, onClick: () => navigate("/meals/morning") },
              { label: t.lunch, onClick: () => navigate("/meals/lunch") },
              { label: t.evening, onClick: () => navigate("/meals/evening") },
              { label: t.ingredients, onClick: () => navigate("/ingredients") },
            ]}
          />
        </div>

        {/* Language */}
        <div className="lang">
          <RippleButton onClick={() => setOpenLang((v) => !v)}>
            {t.language}: {lang.toUpperCase()}
          </RippleButton>
          <Dropdown
            open={openLang}
            onClose={() => setOpenLang(false)}
            items={[
              {
                label: "English (EN)",
                right: lang === LANGS.EN ? "✓" : "",
                onClick: () => setLang(LANGS.EN),
              },
              {
                label: "Македонски (MK)",
                right: lang === LANGS.MK ? "✓" : "",
                onClick: () => setLang(LANGS.MK),
              },
            ]}
          />
        </div>
      </div>
    </header>
  );
}
