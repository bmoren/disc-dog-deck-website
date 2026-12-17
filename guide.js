// Disc Dog Deck guide: contents highlighting and copy buttons.
// Everything here is an enhancement; the page reads fine without it.

(function () {
  // ---------- contents highlighting ----------
  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  const targets = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const toc = document.querySelector('.toc');
    const narrow = window.matchMedia('(max-width: 900px)');
    const visible = new Map();
    let currentId = null;
    // Wait until the page has stopped moving before sliding the bar:
    // phones interrupt a page's momentum scroll if another scroller moves mid-swipe.
    let idle;
    const slideBar = () => {
      const a = toc && toc.querySelector('a.active');
      if (!a) return;
      const left = a.offsetLeft - (toc.clientWidth - a.offsetWidth) / 2;
      if (Math.abs(toc.scrollLeft - left) > 4) toc.scrollLeft = Math.max(0, left);
    };
    const slideBarSoon = () => { clearTimeout(idle); idle = setTimeout(slideBar, 250); };
    window.addEventListener('scroll', () => { if (idle) slideBarSoon(); }, { passive: true });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => visible.set(en.target.id, en.isIntersecting));
      const current = targets.find((t) => visible.get(t.id));
      if (!current || current.id === currentId) return;
      currentId = current.id;
      links.forEach((a) => {
        const on = a.getAttribute('href') === '#' + current.id;
        a.classList.toggle('active', on);
        // On phones the contents is a sideways tab bar: slide only the bar
        // so the active tab shows. Never move the page itself.
      });
      if (narrow.matches) slideBarSoon();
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
