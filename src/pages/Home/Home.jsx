import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <div className={styles.container}>
     
      <nav className={styles.nav}>
        <NavLink to="/" className={styles.link}>
          Startseite
        </NavLink>
        <NavLink to="/artikel" className={styles.link}>
          Artikelliste
        </NavLink>
      </nav>

     
      <h1>Willkommen in meinem Blog!</h1>
      <p>Hier findest du Artikel über React und Webentwicklung 🚀</p>
    </div>
  );
};

export default Home;