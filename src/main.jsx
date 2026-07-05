import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import "./index.css";
import App from "./App";

import { DashboardProvider } from "./context/DashboardContext";

<Toaster
  position="top-right"
  toastOptions={{
    duration: 2000,
  }}
/>
createRoot(document.getElementById("root")).render(
  <StrictMode>

    <DashboardProvider>
      <Toaster />
      <App />

    </DashboardProvider>

  </StrictMode>
);