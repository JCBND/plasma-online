import styles from './ClarificationNotice.module.css';

type ClarificationNoticeProps = {
  answer: string;
};

export function ClarificationNotice({ answer }: ClarificationNoticeProps) {
  return (
    <section className={styles.box} aria-labelledby="clarification-sent-title">
      <h2 id="clarification-sent-title" className={styles.title}>
        Ответ по позиции 10 отправлен
      </h2>
      <p className={styles.answer}>{answer}</p>
    </section>
  );
}
