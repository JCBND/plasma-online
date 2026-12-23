import type { Payer as PayerData } from '../domain/types';
import styles from './Payer.module.css';

type PayerProps = {
  payer: PayerData;
};

export function Payer({ payer }: PayerProps) {
  return (
    <section aria-labelledby="payer-title">
      <h2 id="payer-title" className={styles.title}>
        Реквизиты плательщика
      </h2>
      <dl className={styles.list}>
        <div>
          <dt>Наименование</dt>
          <dd>{payer.name}</dd>
        </div>
        <div>
          <dt>ИНН</dt>
          <dd>{payer.inn}</dd>
        </div>
        <div>
          <dt>КПП</dt>
          <dd>{payer.kpp}</dd>
        </div>
        <div>
          <dt>Адрес</dt>
          <dd>{payer.address}</dd>
        </div>
        <div>
          <dt>Эл. почта</dt>
          <dd>{payer.email}</dd>
        </div>
      </dl>
      <p className={styles.note}>Учебные данные, счёт не для оплаты</p>
    </section>
  );
}
