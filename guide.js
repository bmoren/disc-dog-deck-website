// Disc Dog Deck guide: contents highlighting and copy buttons.
// Everything here is an enhancement; the page reads fine without it.

(function () {
  // ---------- contents highlighting ----------
  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  const targets = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const visible = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => visible.set(en.target.id, en.isIntersecting));
      const current = targets.find((t) => visible.get(t.id));
      if (!current) return;
      links.forEach((a) => {
        const on = a.getAttribute('href') === '#' + current.id;
        a.classList.toggle('active', on);
        if (on && window.matchMedia('(max-width: 900px)').matches) {
          a.scrollIntoView({ block: 'nearest', inline: 'center' });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    targets.forEach((t) => io.observe(t));
  }

  // ---------- copy buttons ----------
  document.querySelectorAll('pre[data-copy]').forEach((pre) => {
    const b = document.createElement('button');
    b.className = 'copy';
    b.type = 'button';
    b.textContent = 'Copy';
    b.addEventListener('click', async () => {
      const code = pre.querySelector('code');
      const text = code ? code.textContent : pre.textContent;
      try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
      catch { b.textContent = 'Select & copy'; }
      setTimeout(() => (b.textContent = 'Copy'), 1500);
    });
    pre.appendChild(b);
  });
})();
