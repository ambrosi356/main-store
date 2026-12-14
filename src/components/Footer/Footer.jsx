import React from "react";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className={styles.footerCont}>
      <nav className={styles.navCont}>
        <a href="https://www.facebook.com/ambrosi.beradze/" target="_blank" rel="noopener noreferrer" className={styles.linkCont}>
          <img src="/Facebook.svg" alt="Facebook Icon" className={styles.imageCont} />
          ჩვენი Facebook გვერდი
        </a>
      <p>©All Right Reserved | {year}</p>
        <a href="https://www.instagram.com/ambrosiberadze/" target="_blank" rel="noopener noreferrer" className={styles.linkCont}>
          <img src="/Instagram_icon.png" alt="Instagram Icon" className={styles.imageCont} />
          ჩვენი Instagram გვერდი
        </a>
      </nav>
    </footer>
  );
};

export default Footer;
