import styles from './Features.module.css';

interface Feature {
  title: string;
  text: string;
}

const features: Feature[] = [
  { title: 'Быстрый старт', text: 'Подключите проект за пару минут.' },
  { title: 'Метрики', text: 'Графики показывают прогресс команды.' },
  { title: 'Уведомления', text: 'Напоминания о дедлайнах и блокерах.' },
  { title: 'Интеграции', text: 'GitHub, Slack и Telegram в одном окне.' },
  { title: 'Безопасность', text: 'Шифрование и роли доступа.' },
  { title: 'Отчёты', text: 'Экспорт в PDF и Excel в одно нажатие.' },
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <h2 className={styles.heading}>Возможности</h2>
      <div className={styles.grid}>
        {features.map((f) => (
          <div key={f.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardText}>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
