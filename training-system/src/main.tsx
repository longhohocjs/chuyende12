import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx"; // ← sửa thành .jsx

// Thêm dấu chấm than (!) để khẳng định element root luôn tồn tại (Non-null assertion)
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
