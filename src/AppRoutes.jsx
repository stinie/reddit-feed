import { Navigate, Route, Routes } from "react-router";
import App from "./App";

function AppRoutes() {
  return (
    <Routes>
      {/* Replace the root URL with the feed URL. */}
      <Route path="/" element={<Navigate to="/feed" replace />} />

      <Route path="/feed" element={<App />} />
    </Routes>
  );
}

export default AppRoutes;