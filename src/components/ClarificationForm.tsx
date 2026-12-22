import { useState, type FormEvent } from 'react';
import styles from './ClarificationForm.module.css';

export const CLARIFICATION_QUESTION =
  'Какой класс жёсткости нужен для тройника DN160/110: SN4 или SN8?';

type ClarificationFormProps = {
  itemId: number;
  onSubmit: (answer: string) => void;
};

export function ClarificationForm({ itemId, onSubmit }: ClarificationFormProps) {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = answer.trim();
    if (trimmed === '') {
      setError('Напишите ответ, чтобы продолжить.');
      return;
    }
    onSubmit(trimmed);
  };

  return (
    <section className={styles.box} aria-labelledby="clarification-title">
      <h2 id="clarification-title" className={styles.title}>
        Уточнение по позиции {itemId}
      </h2>
      <p>{CLARIFICATION_QUESTION}</p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="clarification-answer">
          Ваш ответ
        </label>
        <textarea
          id="clarification-answer"
          className={styles.textarea}
          rows={4}
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            if (error !== null) {
              setError(null);
            }
          }}
        />
        {error !== null ? <p className={styles.error}>{error}</p> : null}
        <button className={styles.submit} type="submit">
          Отправить ответ
        </button>
      </form>
    </section>
  );
}
