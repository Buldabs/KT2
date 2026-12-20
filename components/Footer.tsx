import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <a href="#features">Возможности</a>
        <a href="#about">О проекте</a>
        <a href="#contacts">Контакты</a>
      </div>
      <div>© 2026 DevPulse</div>
    </footer>
  );
}
