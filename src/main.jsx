import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css"; // Loads CSS variables used by every other CSS file
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
