import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// React app ko browser ke root element mein render karta hai
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);