import styles from "./page.module.css";

console.log(styles)
const About = () => {

    return  (
    <main className={styles.mainCont}>
      <h1 className={styles.title}>About Page</h1>
      <img src="/Ultra Hub.png" alt="" className={styles.imageCont} />
    </main>
  );
};

export default About;