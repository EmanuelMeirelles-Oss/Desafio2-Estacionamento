.main {
  position: relative; z-index: 1;
  display: flex; align-items: flex-start; justify-content: center;
  padding: 3rem 1.5rem; min-height: calc(100vh - 64px);
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  width: 100%; max-width: 680px;
  overflow: hidden;
  box-shadow: 0 24px 64px rgba(0,0,0,0.5);
  animation: slideUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

.header {
  background: linear-gradient(135deg, var(--surface2) 0%, rgba(240,192,64,0.06) 100%);
  border-bottom: 1px solid var(--border);
  padding: 2rem 2.5rem 1.75rem;
}

.badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(240,192,64,0.12);
  border: 1px solid rgba(240,192,64,0.25);
  color: var(--accent);
  font-size: 0.72rem; font-weight: 600;
  letter-spacing: 0.08em; text-transform: uppercase;
  padding: 4px 10px; border-radius: 100px;
  margin-bottom: 1rem;
}

.header h1 {
  font-family: var(--font-display);
  font-size: 1.75rem; font-weight: 700;
  letter-spacing: -0.04em;
}

.header p { color: var(--muted); font-size: 0.875rem; margin-top: 0.4rem; }

.form { padding: 2rem 2.5rem 2.5rem; }

.sectionLabel {
  font-family: var(--font-display);
  font-size: 0.7rem; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 1rem; margin-top: 1.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}

.grid1 { display: grid; gap: 1rem; margin-top: 1rem; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }

.field { display: flex; flex-direction: column; gap: 6px; }

.field label {
  font-size: 0.8rem; font-weight: 500;
  color: var(--muted); letter-spacing: 0.01em;
}

.field input,
.field select {
  background: var(--surface2);
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  color: var(--text);
  font-size: 0.9rem;
  padding: 0.65rem 0.9rem;
  transition: border-color 0.2s, box-shadow 0.2s;
  outline: none; width: 100%;
}

.field input::placeholder { color: var(--muted); opacity: 0.6; }
.field select option { background: var(--surface2); }

.field input:focus,
.field select:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(240,192,64,0.12);
}

.inputError {
  border-color: var(--error) !important;
  box-shadow: 0 0 0 3px rgba(248,113,113,0.1) !important;
}

.fieldError { font-size: 0.75rem; color: var(--error); }

.actions { margin-top: 2rem; display: flex; gap: 1rem; }

.btnPrimary {
  flex: 1;
  background: var(--accent); color: #0b0c10;
  font-family: var(--font-display);
  font-size: 0.95rem; font-weight: 700;
  border: none; border-radius: var(--radius);
  padding: 0.85rem 1.5rem;
  transition: all 0.2s;
}
.btnPrimary:hover { background: #f5d060; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(240,192,64,0.25); }

.btnSecondary {
  padding: 0.85rem 1.5rem;
  background: transparent;
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  color: var(--muted); font-size: 0.875rem; font-weight: 500;
  transition: all 0.2s;
}
.btnSecondary:hover { border-color: var(--text); color: var(--text); }

@media (max-width: 600px) {
  .grid2, .grid3 { grid-template-columns: 1fr; }
  .header, .form { padding: 1.5rem; }
}
