/* Noura: menu, video, biografie del team, prenotazione su WhatsApp. Niente librerie, niente cookie.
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

  /* ---------- video (la sala dietro l'insegna, l'ingresso): da tablet in su, senza «riduci movimento»
     né risparmio dati. Ognuno ha il suo pulsante e si ferma quando esce dallo schermo. ---------- */
  const risparmio = navigator.connection && navigator.connection.saveData;
  if (!risparmio && matchMedia('(min-width: 761px)').matches && !menoMovimento.matches) {
    document.querySelectorAll('[data-video]').forEach((video) => {
      const media = video.parentElement;
      const box = video.closest('[data-video-box]') || media;
      const pausa = box.querySelector('[data-pausa]');
      let fermatoDaChi = false;
      const etichetta = () => { if (pausa) pausa.textContent = video.paused ? 'Avvia il video' : 'Ferma il video'; };
      const avvia = () => {
        if (!video.src) video.src = video.dataset.src;
        video.play().catch(() => {});
      };
      video.addEventListener('playing', () => { media.classList.add('video-pronto'); if (pausa) pausa.hidden = false; etichetta(); });
      video.addEventListener('pause', etichetta);
      if (pausa) pausa.addEventListener('click', () => {
        if (video.paused) { fermatoDaChi = false; avvia(); } else { fermatoDaChi = true; video.pause(); }
      });
      new IntersectionObserver(([v]) => {
        if (v.isIntersecting) { if (!fermatoDaChi) avvia(); } else if (!video.paused) video.pause();
      }, { threshold: 0.15 }).observe(box);
    });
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
