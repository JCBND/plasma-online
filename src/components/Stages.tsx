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
      {clarification ? (
        <p className={styles.note}>
          Сейчас этап подбора приостановлен: нужно уточнение по позиции.
        </p>
      ) : null}
      <ol className={styles.list}>
        {stages.map((stage, index) => (
          <li
            key={stage.id}
            className={
              stage.mark === 'current' ? styles.current : styles.item
            }
          >
            <span className={styles.index}>{index + 1}</span>
            <span className={styles.body}>
              <span className={styles.label}>{stage.label}</span>
              <span className={styles.mark}>{MARK_LABEL[stage.mark]}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
