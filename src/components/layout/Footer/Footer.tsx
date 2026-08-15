import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} Jay Chhaya.
        </p>
      </div>
    </footer>
  );
}
