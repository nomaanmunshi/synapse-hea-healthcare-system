import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthProvider";
import "./index.css";

// GitHub Pages does not provide the history API fallback needed for direct
// navigation to nested BrowserRouter routes. Use hash routing for static previews.
const Router = import.meta.env.VITE_GITHUB_PAGES === "true" ? HashRouter : BrowserRouter;
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router>
      <AuthProvider><App /></AuthProvider>
    </Router>
  </StrictMode>,
);
