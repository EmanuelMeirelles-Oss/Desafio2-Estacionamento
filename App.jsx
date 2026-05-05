.grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-top: 0.25rem;
}

.vaga {
  aspect-ratio: 1;
  border-radius: 10px;
  border: 2px solid var(--border);
  background: var(--surface2);
  color: var(--text);
  font-family: var(--font-display);
  font-size: 0.85rem; font-weight: 700;
  cursor: pointer; transition: all 0.2s;
  display: flex; align-items: center; justify-content: center;
  flex-direction: column; gap: 2px;
}

.num    { font-size: 0.95rem; }
.status { font-size: 0.55rem; font-weight: 400; font-family: var(--font-body); color: var(--muted); letter-spacing: 0.05em; }

.vaga:hover:not(.ocupada):not(.selecionada) {
  border-color: var(--accent);
  background: rgba(240,192,64,0.08);
}

.ocupada {
  background: rgba(248,113,113,0.07);
  border-color: rgba(248,113,113,0.3);
  color: var(--muted);
  cursor: not-allowed;
}
.ocupada .status { color: var(--error); }

.selecionada {
  background: rgba(240,192,64,0.15);
  border-color: var(--accent);
  color: var(--accent);
}

.erro {
  font-size: 0.75rem;
  color: var(--error);
  margin-top: 8px;
}
