import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppContent from "./App";
import { SettingsProvider } from "./context/SettingsContext";
import "./App.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  </BrowserRouter>
);
