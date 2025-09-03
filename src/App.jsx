import './App.css'
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import ArtikelListe from "./pages/ArtikelListe/ArtikelListe";
import Artikel from "./pages/Artikel/Artikel";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artikel" element={<ArtikelListe />} />
        <Route path="/artikel/:id" element={<Artikel />} />
      </Routes>
    </Router>
  );
}

export default App;

