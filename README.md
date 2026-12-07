# Blend — Un brindisi di Natale

Auguri natalizi di Enoteca Blend: una busta tridimensionale, una lettera da estrarre e una carta dei vini sfogliabile in stile paper origami. Palette bianco, nero e champagne. È un messaggio di ringraziamento ai clienti, senza listino o prezzi.

[Apri l’anteprima interattiva esistente](https://blend-carta-vini-paper-2026.halvedtoucan2.chatgpt.site/)

![La carta natalizia di Blend aperta](docs/anteprima.jpg)

## Aprire subito il progetto

Aprire `index.html` in un browser. È già generato: font, illustrazioni, programma e voce di Babbo Natale sono incorporati. La musica di sottofondo (`assets/audio/pulsebox-fun-christmas-jazz-432319.mp3`, 2,4 MB) resta un file esterno, così la pagina si apre subito anche su rete mobile: va pubblicata insieme a `index.html`. Non occorre installare dipendenze per visualizzarlo. `assets/anteprima.jpg` serve soltanto alla condivisione del link.

Per un server locale:

```bash
python3 -m http.server 8000
```

Aprire `http://localhost:8000`.

## Pubblicazione su GitHub Pages

> Nota: in questo repository il workflow `.github/workflows/pages.yml` non è incluso, perché il sito viene pubblicato altrove. Per usare GitHub Pages va ricreato.

1. Estrarre lo ZIP e aprire la cartella `blend-github`.
2. Creare un repository, ad esempio `blend-natale`. Per utilizzare Pages con GitHub Free, scegliere un repository pubblico.
3. Caricare il contenuto della cartella estratta, compresi `index.html`, `assets`, `src`, `scripts`, `tests`, `project.json`, `.nojekyll` e `.github`. Caricare i file, non lo ZIP. `index.html` deve essere nella radice del repository.
4. In **Settings → Pages → Build and deployment → Source**, scegliere **GitHub Actions**.
5. Se necessario, aprire **Actions → Pubblica gli auguri Blend → Run workflow**, sul ramo `main`.
6. Attendere il completamento dei processi `build` e `deploy`. L’indirizzo definitivo sarà indicato in **Settings → Pages** e nel workflow.

Il workflow genera la pagina con gli URL assoluti corretti per l’anteprima sociale, anche nella sottocartella del repository o con un dominio personalizzato già configurato in Pages. Non servono chiavi o credenziali personalizzate. Se il ramo principale ha un nome diverso da `main`, modificarlo in `.github/workflows/pages.yml`.

L’export è pronto per il repository scelto; durante questa preparazione non è stata eseguita una pubblicazione su GitHub.

## Sorgenti e modifiche

| Percorso | Contenuto |
| --- | --- |
| `index.html` | Pagina autonoma pronta da aprire. |
| `src/index.template.html` | Testi, copertina, capitoli e struttura della carta. |
| `src/styles.css` | Carta, busta, colori, animazioni e adattamento mobile. |
| `src/app.js` | Estrazione, sfoglio, audio, stella, lucine e slitta. |
| `src/assets.json` | Elenco e tipi dei file incorporati dal generatore. |
| `assets/images` | Logo Blend, bottiglie, bollicine, cantina, slitta, paperella e grana della carta. |
| `assets/audio` | Sottofondo jazz aggiornato e voce di Babbo Natale. |
| `assets/fonts` | Font locali e relative licenze. |
| `assets/anteprima.jpg` | Copertina Blend, 1200 × 630, per la condivisione del link. |
| `scripts` | Generazione e controlli, con la libreria standard Python. |
| `tests` | Verifiche del controller delle pagine e della scena finale. |
| `.github/workflows/pages.yml` | Pubblicazione automatica su GitHub Pages. |

Dopo una modifica ai sorgenti o alle immagini, rigenerare la pagina:

```bash
python3 scripts/build.py
```

Controlli disponibili:

```bash
python3 scripts/check.py
node --check src/app.js
node tests/page-motion.test.cjs
```

Caricare anche il nuovo `index.html` per mantenere aggiornata l’anteprima apribile direttamente. Il workflow rigenera comunque la pagina dai sorgenti prima dei controlli e della pubblicazione.

In `src/assets.json`, `mime` determina il tipo delle risorse e va mantenuto corretto; `bytes` documenta la dimensione originaria. Le chiavi interne `coffee`, `tea`, `sweets` e `tree` sono quelle ereditate dal motore del libro: puntano alle illustrazioni Blend, compresa la bottiglia natalizia.

Le immagini restano incorporate durante la generazione per conservare il funzionamento delle superfici curve delle pagine e dell’immagine della bottiglia dentro SVG.

## Altro hosting o pubblicazione manuale

Impostare `site_url` in `project.json` con l’URL definitivo completo, compresa l’eventuale sottocartella. Rigenerare e caricare `index.html`, `assets/anteprima.jpg` e le licenze dei font. In alternativa:

```bash
python3 scripts/build.py --site-url https://esempio.it/auguri-blend/ --output _site
```

La cartella `_site` è pronta per un hosting statico. Per GitHub Pages il workflow imposta automaticamente il relativo indirizzo.

## Ottimizzazione mobile

- La busta aperta, con il lembo e il sigillo ribaltati, viene rimpicciolita e ricentrata sugli schermi stretti, così resta interamente visibile.
- La busta chiusa lascia libera la fascia in alto con i pulsanti audio e ricomincia.
- Testo delle pagine più leggibile su telefono (minimo 12 px, 11 px sugli schermi molto bassi).
- Nessuno zoom al doppio tocco, nessun lampeggio blu al tocco su Android, nessun «tira per aggiornare» durante i gesti.
- Barra del browser in tinta con lo sfondo e supporto alle aree sicure di iPhone.
- Pagina ridotta da 4,9 MB a 1,7 MB spostando la musica in un file esterno.

## Esperienza

- Toccare il sigillo per aprire la busta nera e trascinare la lettera verso sinistra. La freccia suggerisce il gesto.
- Sfogliare con dito, mouse o pulsanti circolari. Sono disponibili chiusura e riapertura con pagina ricordata, audio e riavvio.
- Nell’ultima scena toccare la stella: la bottiglia si illumina con 13 lampadine bianche/champagne e passa la slitta di Babbo Natale con bottiglie e grappoli d’uva.
- Il retro contiene i collegamenti a Enoteca Blend e Digitalmente Online.
- La musica parte dopo un’interazione. Il sottofondo è `pulsebox-fun-christmas-jazz-432319.mp3`, conservato integralmente dalla versione aggiornata; il volume è basso rispetto agli effetti.
- L’interfaccia rispetta la preferenza di movimento ridotto.

## Materiali e verifiche

Le condizioni dei materiali sono riepilogate in `CREDITI.md`. I controlli eseguiti durante l’export e i loro limiti sono in `VERIFICA.md`.

Documentazione GitHub: [pubblicare con un workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) e [configurare GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
