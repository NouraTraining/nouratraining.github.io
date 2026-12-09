# Noura · anteprima del sito

Pagine statiche del nuovo sito di Noura, servite da GitHub Pages su https://nouratraining.github.io
(fuori dai motori di ricerca: `noindex` e `robots.txt` in Disallow).

I file qui **si copiano, non si modificano a mano**. Il codice sta nel repo `noura-site` (cartella `docs/`):
da lì si lancia

    rsync -a --delete --exclude .git --exclude .nojekyll --exclude README.md docs/ ../noura-site-pages/

e si pubblica questo repo.
