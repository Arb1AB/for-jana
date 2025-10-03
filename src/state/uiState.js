import React, { createContext, useContext, useEffect, useState } from "react";
import { LANGS } from "../i18n";

const UIState = createContext(null);

export function UIStateProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("fj_lang");
    return saved === LANGS.MK ? LANGS.MK : LANGS.EN;
  });

  useEffect(() => {
    localStorage.setItem("fj_lang", lang);
  }, [lang]);

  return (
    <UIState.Provider value={{ lang, setLang }}>
      {children}
    </UIState.Provider>
  );
}

export function useUIState() {
  return useContext(UIState);
}
