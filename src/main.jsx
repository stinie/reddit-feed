import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import AppRoutes from "./AppRoutes";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Provide browser routing to the component tree. */}
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
);
