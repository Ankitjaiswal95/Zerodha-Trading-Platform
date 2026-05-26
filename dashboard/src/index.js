import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";
import api from "./api";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

api
  .get("/health")
  .then((res) => {
    console.log("Dashboard backend health:", res.data);
  })
  .catch((error) => {
    console.warn("Dashboard backend health check failed:", error.message);
  });
