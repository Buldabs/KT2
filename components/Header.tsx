import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>DevPulse</div>
        <nav className={styles.nav}>
          <a href="#features" className={styles.navLink}>Возможности</a>
          <a href="#about" className={styles.navLink}>О проекте</a>
          <a href="#contacts" className={styles.navLink}>Контакты</a>
        </nav>
        <button className={styles.cta}>Начать</button>
      </div>
    </header>
  );
}
