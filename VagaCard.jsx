.page {
  position: relative; z-index: 1;
  max-width: 1100px; margin: 0 auto;
  padding: 3rem 1.5rem;
}

.pageHeader {
  display: flex; align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 2.5rem; gap: 1rem; flex-wrap: wrap;
}

.pageHeader h1 {
  font-family: var(--font-display);
  font-size: 2rem; font-weight: 800;
  letter-spacing: -0.05em;
}
.pageHeader p { color: var(--muted); font-size: 0.875rem; margin-top: 0.25rem; }

.headerActions { display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; }

.btnRefresh {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 0.5rem 1rem;
  background: transparent;
  border: 1.5px solid var(--border);
  border-radius: 8px; color: var(--muted);
  font-size: 0.82rem; transition: all 0.2s;
}
.btnRefresh:hover { border-color: var(--text); color: var(--text); }

.btnPrimary {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 0.6rem 1.25rem;
  background: var(--accent); color: #0b0c10;
  font-family: var(--font-display);
  font-size: 0.85rem; font-weight: 700;
  border-radius: 8px; text-decoration: none;
  transition: all 0.2s;
}
.btnPrimary:hover { background: #f5d060; transform: translateY(-1px); }

/* STATS */
.stats { display: flex; gap: 1rem; flex-wrap: wrap; }

.stat {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem 1.5rem; min-width: 140px;
  animation: fadeIn 0.4s ease both;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

.statLabel {
  font-size: 0.7rem; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: var(--muted); margin-bottom: 0.4rem;
}

.statValue {
  font-family: var(--font-display);
  font-size: 2rem; font-weight: 800;
  letter-spacing: -0.04em;
}
.total    { color: var(--text); }
.ocupadas { color: var(--error); }
.livres   { color: var(--success); }

/* FILTROS */
.filtros {
  display: flex; gap: 0.5rem;
  margin: 1.5rem 0; flex-wrap: wrap;
}

.filtroBtn {
  padding: 0.45rem 1rem;
  border-radius: 100px;
  border: 1.5px solid var(--border);
  background: transparent; color: var(--muted);
  font-size: 0.82rem; font-weight: 500;
  transition: all 0.2s;
}
.filtroBtn:hover { border-color: var(--accent); color: var(--accent); }
.ativo { background: rgba(240,192,64,0.12); border-color: var(--accent); color: var(--accent); }

/* GRID */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

.empty {
  grid-column: 1/-1; text-align: center;
  padding: 4rem 2rem; color: var(--muted);
  font-size: 3rem;
}
.empty p { font-size: 0.9rem; margin-top: 1rem; }

@media (max-width: 600px) {
  .pageHeader { flex-direction: column; align-items: flex-start; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}
