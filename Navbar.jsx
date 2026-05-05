import React from 'react';
import styles from './VagaSelector.module.css';

export default function VagaSelector({ vagas, vagaSelecionada, onSelect, erro }) {
  return (
    <div>
      <div className={styles.grid}>
        {Object.entries(vagas).map(([num, ocupante]) => {
          const ocupada = ocupante !== null;
          const selecionada = vagaSelecionada === num;
          return (
            <button
              key={num}
              type="button"
              disabled={ocupada}
              onClick={() => !ocupada && onSelect(num)}
              className={[
                styles.vaga,
                ocupada    ? styles.ocupada    : '',
                selecionada ? styles.selecionada : '',
              ].join(' ')}
            >
              <span className={styles.num}>{String(num).padStart(2,'0')}</span>
              <span className={styles.status}>{ocupada ? 'OCUPADA' : 'LIVRE'}</span>
            </button>
          );
        })}
      </div>
      {erro && <p className={styles.erro}>⚠ {erro}</p>}
    </div>
  );
}
