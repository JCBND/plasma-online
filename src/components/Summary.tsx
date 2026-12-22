import { formatKopecks } from '../domain/money';
import type { CabinetView } from '../domain/types';
import styles from './Summary.module.css';

type SummaryProps = {
  view: CabinetView;
  onSimulatePayment?: () => void;
};

export function Summary({ view, onSimulatePayment }: SummaryProps) {
  const waitingPayment =
    view.scenario.processing === 'offer_ready' &&
    view.scenario.payment === 'unpaid';

  return (
    <section className={styles.summary} aria-labelledby="summary-title">
      <h2 id="summary-title" className={styles.title}>
        Итог и оплата
      </h2>
      <p className={styles.total}>
        {view.totalKopecks === null
          ? 'Сумма появится позже'
          : formatKopecks(view.totalKopecks)}
      </p>
      <p>{view.evaluatedLabel}</p>
      <p className={styles.caption}>{view.totalCaption}</p>
      <p className={waitingPayment ? styles.payAttention : styles.pay}>
        Оплата: {view.paymentLabel}
      </p>
      {waitingPayment && onSimulatePayment !== undefined ? (
        <button
          className={styles.payDemo}
          type="button"
          onClick={onSimulatePayment}
        >
          Имитировать оплату (демо)
        </button>
      ) : null}
      {view.invoiceHref !== null ? (
        <p className={styles.invoice}>
          <a
            className={styles.download}
            href={view.invoiceHref}
            download="invoice-demo.pdf"
          >
            Скачать счёт (PDF)
          </a>
          <span className={styles.invoiceMeta}>
            {view.invoiceNumber}. {view.scenario.invoiceHint} {view.invoiceNote}
          </span>
        </p>
      ) : (
        <p className={styles.caption}>{view.scenario.invoiceHint}</p>
      )}
    </section>
  );
}
