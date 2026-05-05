import React from 'react';
import styles from './VagaCard.module.css';

export default function VagaCard({ num, dados }) {
  const ocupada = dados !== null;
  return (
    <div className={`${styles.card} ${ocupada ? styles.ocupada : styles.livre}`}>
      <div className={styles.num}>{String(num).padStart(2,'0')}</div>
      <div className={styles.badge}>
        {ocupada ? '● Ocupada' : '● Disponível'}
      </div>
      <div className={styles.info}>
        {ocupada ? (
          <>
            <strong>{dados.nome}</strong><br />
            {dados.modelo} · {dados.cor}<br />
            Placa: <strong>{dados.placa}</strong><br />
            Apto {dados.apartamento} / Bloco {dados.bloco}
          </>
        ) : (
          <span className={styles.livre_msg}>Vaga livre para reserva.</span>
        )}
      </div>
    </div>
  );
}
