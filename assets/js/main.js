/* Noura: prenotazione del checkup su WhatsApp. Il messaggio si compone qui e si apre già scritto.
   Senza JavaScript il modulo apre comunque WhatsApp con un messaggio di base. */
(() => {
  const modulo = document.querySelector('[data-prenota]');
  if (!modulo) return;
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
})();
