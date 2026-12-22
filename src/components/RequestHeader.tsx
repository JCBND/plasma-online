import type { Ref } from 'react';
import type { CabinetView } from '../domain/types';
import styles from './RequestHeader.module.css';

type RequestHeaderProps = {
  view: CabinetView;
  headingRef: Ref<HTMLHeadingElement>;
};

export function RequestHeader({ view, headingRef }: RequestHeaderProps) {
  const { scenario } = view;
  const actionNeeded = scenario.needsAttention;

  return (
    <header className={styles.header}>
      <p className={styles.kicker}>Кабинет покупателя</p>
      <h1 ref={headingRef} className={styles.title} tabIndex={-1}>
        Заявка № {view.orderNumber}
      </h1>
      <p className={styles.status}>{scenario.headline}</p>
      <div
        className={actionNeeded ? styles.actionNeeded : styles.actionIdle}
      >
        <p className={styles.actionLabel}>Ваше действие</p>
        <p>
          {scenario.buyerAction ?? 'Сейчас от вас ничего не требуется.'}
        </p>
      </div>
      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>Сейчас</dt>
          <dd>{scenario.happening}</dd>
        </div>
        <div className={styles.fact}>
          <dt>Дальше</dt>
          <dd>{scenario.next}</dd>
        </div>
      </dl>
    </header>
  );
}
