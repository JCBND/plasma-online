import type { DemoState } from '../domain/types';
import { DEMO_STATES } from '../status/scenarios';
import styles from './DemoBar.module.css';

const LABELS: Record<DemoState, string> = {
  accepted: 'Принята',
  matching: 'Подбор',
  clarification: 'Уточнение',
  offer_ready: 'Предложение',
  paid: 'Оплачено',
};

type DemoBarProps = {
  value: DemoState;
  onChange: (state: DemoState) => void;
};

export function DemoBar({ value, onChange }: DemoBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.row}>
        <p className={styles.mark}>Демо</p>
        <div
          className={styles.switcher}
          role="group"
          aria-label="Демонстрационные состояния заявки"
        >
          {DEMO_STATES.map((state) => (
            <button
              key={state}
              type="button"
              className={state === value ? styles.active : styles.button}
              aria-pressed={state === value}
              onClick={() => onChange(state)}
            >
              {LABELS[state]}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.note}>
        Переключатель для проверки прототипа. В рабочей системе статус меняется
        по мере обработки заявки.
      </p>
    </div>
  );
}
