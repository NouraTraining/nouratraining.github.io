# Noura · anteprima del sito

Pagine statiche del nuovo sito di Noura, servite da GitHub Pages su https://nouratraining.github.io
(fuori dai motori di ricerca: `noindex` e `robots.txt` in Disallow).

I file qui **si generano, non si modificano a mano**. Il codice sta nel progetto Higgsfield `noura-training`
(cartella `noura-site-hf/` di Alberto): da `app/` si lancia

    bun run build && bun scripts/esporta-pages.mjs ../../noura-site-pages

e si pubblica questo repo.
