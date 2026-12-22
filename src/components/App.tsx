import { useEffect, useState } from 'react';
import { buildCabinetView } from '../domain/view';
import { order } from '../domain/order';
import type { DemoState } from '../domain/types';
import {
  nextStateAfterClarification,
  readDemoState,
  SCENARIOS,
} from '../status/scenarios';
import { ClarificationForm } from './ClarificationForm';
import { ClarificationNotice } from './ClarificationNotice';
import { DemoBar } from './DemoBar';
import { Items } from './Items';
import { Payer } from './Payer';
import { RequestHeader } from './RequestHeader';
import { Stages } from './Stages';
import { Summary } from './Summary';
import styles from './App.module.css';

function writeDemoState(state: DemoState): void {
  const url = new URL(window.location.href);
  url.searchParams.set('state', state);
  window.history.replaceState({}, '', url);
}

export function App() {
  const [demoState, setDemoState] = useState<DemoState>(() =>
    readDemoState(window.location.search),
  );
  const [clarificationAnswer, setClarificationAnswer] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const onPopState = () => {
      setDemoState(readDemoState(window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scenario = SCENARIOS[demoState];
  const view = buildCabinetView(order, scenario, import.meta.env.BASE_URL);
  const pendingItem = order.items.find((item) => item.status === 'pending');

  const changeDemoState = (state: DemoState) => {
    writeDemoState(state);
    setDemoState(state);
  };

  const submitClarification = (answer: string) => {
    setClarificationAnswer(answer);
    changeDemoState(nextStateAfterClarification());
  };

  return (
    <div className={styles.page}>
      <DemoBar value={demoState} onChange={changeDemoState} />
      <main className={styles.sheet}>
        <RequestHeader view={view} />
        {scenario.showClarificationForm && pendingItem !== undefined ? (
          <ClarificationForm
            itemId={pendingItem.id}
            onSubmit={submitClarification}
          />
        ) : null}
        {demoState === 'matching' && clarificationAnswer !== null ? (
          <ClarificationNotice answer={clarificationAnswer} />
        ) : null}
        <Summary view={view} />
        <Stages
          stages={view.stages}
          clarification={scenario.processing === 'clarification'}
        />
        <Items items={view.items} offerMode={scenario.offerMode} />
        <Payer payer={view.payer} />
      </main>
    </div>
  );
}
