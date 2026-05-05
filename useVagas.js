.nav {
  position: sticky; top: 0; z-index: 100;
  background: rgba(11,12,16,0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  padding: 0 2rem;
  display: flex; align-items: center; justify-content: space-between;
  height: 64px;
}

.logo {
  font-family: var(--font-display);
  font-weight: 800; font-size: 1.25rem;
  letter-spacing: -0.03em;
  color: var(--accent);
}
.logo span { color: var(--text); }

.links { list-style: none; display: flex; gap: 0.25rem; }

.links a {
  text-decoration: none;
  font-size: 0.875rem; font-weight: 500;
  color: var(--muted);
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.2s;
}
.links a:hover { color: var(--text); background: var(--surface2); }
.links a.active { color: var(--accent); background: rgba(240,192,64,0.1); }
