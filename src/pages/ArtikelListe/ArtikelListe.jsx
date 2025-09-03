import React from "react";
import { Link } from "react-router-dom";
import styles from "./ArtikelListe.module.css";

const artikel = [
  { id: 1, title: "Was ist React?" },
  { id: 2, title: "Grundlagen von React Router" },
  { id: 3, title: "Stilisierung von Komponenten in React" },
];

const ArtikelListe = () => {
  return (
    <div className={styles.container}>
      <h2>Artikelliste</h2>
      <ul>
        {artikel.map((item) => (
          <li key={item.id}>
            <Link to={`/artikel/${item.id}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ArtikelListe;
