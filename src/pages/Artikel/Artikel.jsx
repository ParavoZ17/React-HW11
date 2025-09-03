import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./Artikel.module.css";

const artikel = {
  1: { title: "Was ist React?", content: "React ist eine Bibliothek für Benutzeroberflächen..." },
  2: { title: "Grundlagen von React Router", content: "React Router ermöglicht die Navigation..." },
  3: { title: "Stilisierung von Komponenten", content: "In React kann man CSS-Module, styled-components nutzen..." },
};

const Artikel = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = artikel[id];

  if (!item) {
    return <h2>Artikel nicht gefunden 😢</h2>;
  }

  return (
    <div className={styles.container}>
      <h2>{item.title}</h2>
      <p>{item.content}</p>
      <button onClick={() => navigate("/artikel")}>Zurück zur Artikelliste</button>
    </div>
  );
};

export default Artikel;
