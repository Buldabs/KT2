import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>DevPulse — панель для задач</h1>
      <p className={styles.subtitle}>
        Простой сервис для небольших команд: задачи, дедлайны и прогресс в одном месте.
      </p>
      <button className={styles.cta}>Попробовать</button>
    </section>
  );
}
