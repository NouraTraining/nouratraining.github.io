/* Noura: menu, video dell'insegna, biografie del team, prenotazione su WhatsApp. Niente librerie, niente cookie.
   Senza JavaScript il sito resta completo: il menu è un <details>, le biografie sono intere,
   il modulo apre comunque WhatsApp con un messaggio di base. */
(() => {
  const menoMovimento = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- menu (telefono e tablet) ---------- */
  const menu = document.querySelector('.menu');
  if (menu) {
    const summary = menu.querySelector('summary');
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); }
    });
    menu.addEventListener('toggle', () => {
      document.documentElement.style.overflow = menu.open ? 'hidden' : '';
      summary.textContent = menu.open ? 'Chiudi' : 'Menu';
    });
  }

  /* ---------- video dell'insegna: da tablet in su, senza «riduci movimento» né risparmio dati ---------- */
  const media = document.querySelector('[data-media]');
  const video = media && media.querySelector('[data-video]');
  if (video) {
    const pausa = document.querySelector('[data-pausa]');
    const risparmio = navigator.connection && navigator.connection.saveData;
    let fermatoDaChi = false;
    const etichetta = () => { pausa.textContent = video.paused ? 'Avvia il video' : 'Ferma il video'; };
    const avvia = () => {
      if (!video.src) video.src = video.dataset.src;
      video.play().catch(() => {});
    };
    if (!risparmio && matchMedia('(min-width: 761px)').matches && !menoMovimento.matches) {
      video.addEventListener('playing', () => { media.classList.add('video-pronto'); pausa.hidden = false; etichetta(); });
      video.addEventListener('pause', etichetta);
      pausa.addEventListener('click', () => {
        if (video.paused) { fermatoDaChi = false; avvia(); } else { fermatoDaChi = true; video.pause(); }
      });
      // fermo quando non si vede, per non consumare batteria
      new IntersectionObserver(([v]) => {
        if (v.isIntersecting) { if (!fermatoDaChi) avvia(); } else if (!video.paused) video.pause();
      }, { threshold: 0.15 }).observe(media);
    }
  }

  /* ---------- biografie del team: quattro righe, poi «Leggi» ---------- */
  document.querySelectorAll('.persona').forEach((p) => {
    const bio = p.querySelector('.persona__bio');
    const btn = p.querySelector('.persona__altro');
    if (!bio || !btn || bio.scrollHeight - bio.clientHeight < 4) return; // sta già tutta
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const aperta = bio.classList.toggle('aperta');
      btn.setAttribute('aria-expanded', String(aperta));
      btn.textContent = aperta ? 'Chiudi' : 'Leggi';
    });
  });

  /* ---------- prenotazione: il messaggio si compone qui e si apre già scritto ---------- */
  const modulo = document.querySelector('[data-prenota]');
  if (modulo) {
    const scelta = modulo.querySelector('[data-scelta]');
    modulo.addEventListener('change', (e) => {
      if (e.target.name === 'quando' && scelta) scelta.textContent = e.target.value || 'qualsiasi momento';
    });
    modulo.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(modulo);
      const nome = String(f.get('nome') || '').trim();
      const quando = String(f.get('quando') || '');
      const preferenza = quando ? ` Se possibile ${quando}.` : '';
      const testo = `Ciao Noura, sono ${nome}. Vorrei prenotare il checkup.${preferenza}`;
      window.open(`https://wa.me/393318084012?text=${encodeURIComponent(testo)}`, '_blank', 'noopener');
    });
  }
})();
