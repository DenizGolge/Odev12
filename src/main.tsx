import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import HomePage from "./components/HomePage";
import AddHomePage from "./components/AddHomePage";
import HomeDetailPage from "./components/HomeDetailPage";
import EditHomePage from "./components/EditHomePage";
import Header from "./components/Header";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/homes" element={<HomePage />} />
            <Route path="/homes/new" element={<AddHomePage />} />
            <Route path="/homes/:id" element={<HomeDetailPage />} />
            <Route path="/homes/:id/edit" element={<EditHomePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  </StrictMode>
);
