import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/Calendar.css"; // Pointing to your existing styles folder
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);