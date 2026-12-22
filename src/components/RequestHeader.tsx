import type { Ref } from 'react';
import { formatKopecks } from '../domain/money';
import type { CabinetView } from '../domain/types';
import styles from './RequestHeader.module.css';

type RequestHeaderProps = {
  view: CabinetView;
  headingRef: Ref<HTMLHeadingElement>;
};

export function RequestHeader({ view, headingRef }: RequestHeaderProps) {
  const { scenario } = view;
  const actionNeeded = scenario.needsAttention;
  const totalKopecks = view.totalKopecks;
  const showMoneyLine = scenario.id !== 'accepted' && totalKopecks !== null;
  const isPreliminary = scenario.totalKind === 'preliminary';
  const invoiceHref = view.invoiceHref;
  const showInvoiceLink = invoiceHref !== null && !isPreliminary;

  return (
    <header className={styles.header}>
      <p className={styles.kicker}>Кабинет покупателя</p>
      <h1 ref={headingRef} className={styles.title} tabIndex={-1}>
        Заявка № {view.orderNumber}
      </h1>
      <p className={styles.status}>{scenario.headline}</p>
      <div className={actionNeeded ? styles.actionNeeded : styles.actionIdle}>
        <p className={styles.actionLabel}>Ваше действие</p>
        <p className={styles.actionText}>
          {scenario.buyerAction ?? 'Сейчас от вас ничего не требуется.'}
        </p>
        {showMoneyLine ? (
          <p className={styles.moneyLine}>
            {isPreliminary ? (
              <span className={styles.prelim}>предварительно</span>
            ) : null}
            <span>{formatKopecks(totalKopecks)}</span>
            {showInvoiceLink ? (
              <a
                className={styles.invoiceLink}
                href={invoiceHref}
                download="invoice-demo.pdf"
              >
                Скачать счёт
              </a>
            ) : null}
          </p>
        ) : null}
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
