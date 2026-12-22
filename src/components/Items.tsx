import type { CabinetItem, OfferMode } from '../domain/types';
import styles from './Items.module.css';

type ItemsProps = {
  items: CabinetItem[];
  offerMode: OfferMode;
};

export function Items({ items, offerMode }: ItemsProps) {
  const showMoney = offerMode !== 'hidden';

  return (
    <section aria-labelledby="items-title">
      <h2 id="items-title" className={styles.title}>
        Позиции заявки
      </h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">№</th>
              <th scope="col">Вы просили</th>
              <th scope="col" className={styles.numeric}>
                Кол-во
              </th>
              <th scope="col">Предлагаем</th>
              {showMoney ? (
                <>
                  <th scope="col" className={styles.numeric}>
                    Цена
                  </th>
                  <th scope="col" className={styles.numeric}>
                    Сумма
                  </th>
                  <th scope="col">Срок</th>
                </>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <ItemRow key={item.id} item={item} offerMode={offerMode} />
            ))}
          </tbody>
        </table>
      </div>
      <ul className={styles.cards}>
        {items.map((item) => (
          <ItemCard key={item.id} item={item} offerMode={offerMode} />
        ))}
      </ul>
    </section>
  );
}

function ItemRow({
  item,
  offerMode,
}: {
  item: CabinetItem;
  offerMode: OfferMode;
}) {
  const pendingOffer = item.supplierName === null;

  return (
    <tr>
      <td>{item.id}</td>
      <td className={styles.name}>{item.clientName}</td>
      <td className={styles.qty}>
        {item.quantity} {item.unit}
      </td>
      {pendingOffer ? (
        <td
          className={styles.pending}
          colSpan={offerMode === 'hidden' ? 1 : 4}
        >
          {item.offerLabel}
        </td>
      ) : (
        <>
          <td className={styles.name}>
            <OfferCell item={item} />
          </td>
          <td className={styles.numeric}>{item.priceLabel}</td>
          <td className={styles.numeric}>{item.lineTotalLabel}</td>
          <td>{item.shippingEta ?? 'Появится позже'}</td>
        </>
      )}
    </tr>
  );
}

function ItemCard({
  item,
  offerMode,
}: {
  item: CabinetItem;
  offerMode: OfferMode;
}) {
  const pendingOffer = item.supplierName === null;

  return (
    <li className={styles.card}>
      <p className={styles.cardIndex}>Позиция {item.id}</p>
      <p className={styles.cardLabel}>Вы просили</p>
      <p className={styles.name}>{item.clientName}</p>
      <p className={styles.cardLabel}>Количество</p>
      <p className={styles.qty}>
        {item.quantity} {item.unit}
      </p>
      <p className={styles.cardLabel}>Предлагаем</p>
      {pendingOffer ? (
        <p className={styles.pending}>{item.offerLabel}</p>
      ) : (
        <>
          <div className={styles.name}>
            <OfferCell item={item} />
          </div>
          {offerMode !== 'hidden' ? (
            <dl className={styles.meta}>
              <div>
                <dt>Цена</dt>
                <dd>{item.priceLabel}</dd>
              </div>
              <div>
                <dt>Сумма</dt>
                <dd>{item.lineTotalLabel}</dd>
              </div>
              <div>
                <dt>Срок</dt>
                <dd>{item.shippingEta ?? 'Появится позже'}</dd>
              </div>
            </dl>
          ) : null}
        </>
      )}
    </li>
  );
}

function OfferCell({ item }: { item: CabinetItem }) {
  return (
    <span>
      {item.supplierName}
      {item.supplierSku !== null ? (
        <span className={styles.sku}>Артикул {item.supplierSku}</span>
      ) : null}
    </span>
  );
}
