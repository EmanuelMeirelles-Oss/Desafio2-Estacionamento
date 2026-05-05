@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:       #0b0c10;
  --surface:  #13151c;
  --surface2: #1c1f2a;
  --border:   #2a2d3a;
  --accent:   #f0c040;
  --text:     #e8eaf0;
  --muted:    #6b7080;
  --success:  #34d399;
  --error:    #f87171;
  --radius:   12px;
  --font-display: 'Syne', sans-serif;
  --font-body:    'DM Sans', sans-serif;
}

html, body, #root {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
}

button { font-family: var(--font-body); cursor: pointer; }
input, select { font-family: var(--font-body); }
