// src/index.js or src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client"; // React 18
import App from "./App"; // Your main App component
import "./index.css"; // Optional global styles

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);