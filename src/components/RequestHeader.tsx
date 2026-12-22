import type { Ref } from 'react';
import type { CabinetView } from '../domain/types';
import styles from './RequestHeader.module.css';

type RequestHeaderProps = {
  view: CabinetView;
  headingRef: Ref<HTMLHeadingElement>;
};

export function RequestHeader({ view, headingRef }: RequestHeaderProps) {
  const { scenario } = view;

  return (
    <header className={styles.header}>
      <p className={styles.kicker}>Кабинет покупателя</p>
      <h1 ref={headingRef} className={styles.title} tabIndex={-1}>
        Заявка № {view.orderNumber}
      </h1>
      <p className={styles.status}>{scenario.headline}</p>
      <dl className={styles.facts}>
        <div>
          <dt>Сейчас</dt>
          <dd>{scenario.happening}</dd>
        </div>
        <div>
          <dt>Пройдено</dt>
          <dd>{scenario.passed}</dd>
        </div>
        <div>
          <dt>Дальше</dt>
          <dd>{scenario.next}</dd>
        </div>
        <div className={scenario.needsAttention ? styles.action : undefined}>
          <dt>Ваше действие</dt>
          <dd>
            {scenario.buyerAction ?? 'Сейчас от вас ничего не требуется.'}
          </dd>
        </div>
      </dl>
    </header>
  );
}
