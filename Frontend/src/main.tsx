import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Router from "./routes";
import "./assets/styles/styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router />
  </StrictMode>
);
