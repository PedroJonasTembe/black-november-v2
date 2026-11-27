import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// Fontes servidas pelo próprio site (mais rápido e sem depender do Google Fonts)
import "@fontsource-variable/montserrat/wght.css";
import "@fontsource/satisfy/latin-400.css";
import "@fontsource/anton/latin-400.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/sections.css";
import "./styles/portfolio.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
