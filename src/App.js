import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import MealsPage from "./pages/MealsPage";
import IngredientsPage from "./pages/IngredientsPage";
import ProcessPage from "./pages/ProcessPage";
import { UIStateProvider } from "./state/uiState";

export default function App() {
  useEffect(() => {
    // (no initMealsOnce needed — dataStore handles default seed automatically)
  }, []);

  return (
    <UIStateProvider>
      <div className="app-root">
        <Header />
        <main className="app-body">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* handles morning, lunch, evening, AND snacks */}
            <Route path="/meals/:period" element={<MealsPage />} />
            <Route path="/ingredients" element={<IngredientsPage />} />
            <Route path="/process/:id" element={<ProcessPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </UIStateProvider>
  );
}
