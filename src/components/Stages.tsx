import type { VisibleStage } from '../domain/types';
import styles from './Stages.module.css';

const MARK_LABEL: Record<VisibleStage['mark'], string> = {
  done: 'Пройдено',
  current: 'Сейчас',
  upcoming: 'Дальше',
};

type StagesProps = {
  stages: VisibleStage[];
  clarification: boolean;
};

export function Stages({ stages, clarification }: StagesProps) {
  return (
    <section aria-labelledby="stages-title">
      <h2 id="stages-title" className={styles.title}>
        Этапы обработки
      </h2>
      <ol className={styles.list}>
        {stages.map((stage) => {
          const waitingAnswer =
            clarification && stage.id === 'matching' && stage.mark === 'current';
          const markLabel = waitingAnswer
            ? 'Ждём ваш ответ'
            : MARK_LABEL[stage.mark];

          return (
            <li
              key={stage.id}
              className={
                stage.mark === 'current' ? styles.current : styles.item
              }
            >
              <span className={styles.marker} aria-hidden="true">
                {stage.mark === 'done' ? (
                  <span className={styles.check}>✓</span>
                ) : (
                  <span
                    className={
                      stage.mark === 'current' ? styles.dotCurrent : styles.dot
                    }
                  />
                )}
              </span>
              <span className={styles.body}>
                <span className={styles.label}>{stage.label}</span>
                <span
                  className={waitingAnswer ? styles.markAttention : styles.mark}
                >
                  {markLabel}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
