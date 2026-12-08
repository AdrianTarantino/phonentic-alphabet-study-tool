# phonentic-alphabet-study-tool

## Description

A web app for studying the International Phonetic Alphabet (IPA). Type a transcription with LaTeX commands from the [`tipa`](https://ctan.org/pkg/tipa) package (e.g. `\textesh` → ʃ), or click symbols in a tabbed table of vowels, pulmonic consonants, non-pulmonic consonants, affricates and other marks. Press Enter to hear the transcription spoken by the [eSpeak NG](https://github.com/espeak-ng/espeak-ng) speech synthesizer, which runs in the browser.

Try out the app here: [Link](https://adriantarantino.github.io/phonentic-alphabet-study-tool/)!

## Lookup tables

Each IPA symbol the app offers, with the LaTeX command that types it. These tables are the data in `phonetic-alphabet-study-tool/lib/ipa.ts`; hovering a cell in the app types out the same command in the cell.

- **type `x`**: a plain ASCII character, typed as itself.
- **—**: no command in this app; pick the symbol from the table. For an ejective, type the letter, then pick ʼ. For an affricate without a command, type the two parts and pick the tie bar from the **Other** tab between them (or pick the affricate itself).

Some standard LaTeX Greek letter names are also accepted, mapped to the IPA symbol meant by them: `\theta` → θ, `\beta` → β, `\chi` → χ, `\phi` → ɸ, `\gamma` → ɣ, `\epsilon` and `\varepsilon` → ɛ, `\upsilon` → ʊ.

A command turns into its symbol once it can't be the start of a longer command: when it is followed by a space (removed), by `{}` (removed, to join it to letters, e.g. `\ae{}b` → æb), or by any other non-letter. Enter also completes a command at the end of the input.

### Vowels

| Symbol | Name | LaTeX (`tipa`) |
| :---: | --- | --- |
| i | close front unrounded vowel | type `i` |
| y | close front rounded vowel | type `y` |
| ɨ | close central unrounded vowel | `\textbari` |
| ʉ | close central rounded vowel | `\textbaru` |
| ɯ | close back unrounded vowel | `\textturnm` |
| u | close back rounded vowel | type `u` |
| ɪ | near-close front unrounded vowel | `\textsci` |
| ʏ | near-close front rounded vowel | `\textscy` |
| ʊ | near-close back rounded vowel | `\textupsilon` |
| e | close-mid front unrounded vowel | type `e` |
| ø | close-mid front rounded vowel | `\o` |
| ɘ | close-mid central unrounded vowel | `\textreve` |
| ɵ | close-mid central rounded vowel | `\textbaro` |
| ɤ | close-mid back unrounded vowel | `\textramshorns` |
| o | close-mid back rounded vowel | type `o` |
| ə | mid central vowel (schwa) | `\textschwa` |
| ɛ | open-mid front unrounded vowel | `\textepsilon` |
| œ | open-mid front rounded vowel | `\oe` |
| ɜ | open-mid central unrounded vowel | `\textrevepsilon` |
| ɞ | open-mid central rounded vowel | `\textcloserevepsilon` |
| ʌ | open-mid back unrounded vowel | `\textturnv` |
| ɔ | open-mid back rounded vowel | `\textopeno` |
| æ | near-open front unrounded vowel | `\ae` |
| ɐ | near-open central vowel | `\textturna` |
| a | open front unrounded vowel | type `a` |
| ɶ | open front rounded vowel | `\textscoelig` |
| ɑ | open back unrounded vowel | `\textscripta` |
| ɒ | open back rounded vowel | `\textturnscripta` |

### Pulmonic consonants

| Symbol | Name | LaTeX (`tipa`) |
| :---: | --- | --- |
| p | voiceless bilabial plosive | type `p` |
| b | voiced bilabial plosive | type `b` |
| t | voiceless alveolar plosive | type `t` |
| d | voiced alveolar plosive | type `d` |
| ʈ | voiceless retroflex plosive | `\textrtailt` |
| ɖ | voiced retroflex plosive | `\textrtaild` |
| c | voiceless palatal plosive | type `c` |
| ɟ | voiced palatal plosive | `\textbardotlessj` |
| k | voiceless velar plosive | type `k` |
| ɡ | voiced velar plosive | `\textscriptg` |
| q | voiceless uvular plosive | type `q` |
| ɢ | voiced uvular plosive | `\textscg` |
| ʔ | glottal stop | `\textglotstop` |
| m | bilabial nasal | type `m` |
| ɱ | labiodental nasal | `\textltailm` |
| n | alveolar nasal | type `n` |
| ɳ | retroflex nasal | `\textrtailn` |
| ɲ | palatal nasal | `\textltailn` |
| ŋ | velar nasal | `\ng` |
| ɴ | uvular nasal | `\textscn` |
| ʙ | bilabial trill | `\textscb` |
| r | alveolar trill | type `r` |
| ʀ | uvular trill | `\textscr` |
| ⱱ | labiodental flap | — |
| ɾ | alveolar tap | `\textfishhookr` |
| ɽ | retroflex flap | `\textrtailr` |
| ɸ | voiceless bilabial fricative | `\textphi` |
| β | voiced bilabial fricative | `\textbeta` |
| f | voiceless labiodental fricative | type `f` |
| v | voiced labiodental fricative | type `v` |
| θ | voiceless dental fricative | `\texttheta` |
| ð | voiced dental fricative | `\dh` |
| s | voiceless alveolar fricative | type `s` |
| z | voiced alveolar fricative | type `z` |
| ʃ | voiceless postalveolar fricative | `\textesh` |
| ʒ | voiced postalveolar fricative | `\textyogh` |
| ʂ | voiceless retroflex fricative | `\textrtails` |
| ʐ | voiced retroflex fricative | `\textrtailz` |
| ç | voiceless palatal fricative | `\c{c}` |
| ʝ | voiced palatal fricative | `\textctj` |
| x | voiceless velar fricative | type `x` |
| ɣ | voiced velar fricative | `\textgamma` |
| χ | voiceless uvular fricative | `\textchi` |
| ʁ | voiced uvular fricative | `\textinvscr` |
| ħ | voiceless pharyngeal fricative | `\textcrh` |
| ʕ | voiced pharyngeal fricative | `\textrevglotstop` |
| h | voiceless glottal fricative | type `h` |
| ɦ | voiced glottal fricative | `\texthth` |
| ɬ | voiceless alveolar lateral fricative | `\textbeltl` |
| ɮ | voiced alveolar lateral fricative | `\textlyoghlig` |
| ʋ | labiodental approximant | `\textscriptv` |
| ɹ | alveolar approximant | `\textturnr` |
| ɻ | retroflex approximant | `\textturnrrtail` |
| j | palatal approximant | type `j` |
| ɰ | velar approximant | `\textturnmrleg` |
| l | alveolar lateral approximant | type `l` |
| ɭ | retroflex lateral approximant | `\textrtaill` |
| ʎ | palatal lateral approximant | `\textturny` |
| ʟ | velar lateral approximant | `\textscl` |

### Non-pulmonic consonants

| Symbol | Name | LaTeX (`tipa`) |
| :---: | --- | --- |
| ʘ | bilabial click | `\textbullseye` |
| ǀ | dental click | `\textpipe` |
| ǃ | (post)alveolar click | — |
| ǂ | palatoalveolar click | `\textdoublebarpipe` |
| ǁ | alveolar lateral click | `\textdoublepipe` |
| ɓ | voiced bilabial implosive | `\texthtb` |
| ɗ | voiced alveolar implosive | `\texthtd` |
| ʄ | voiced palatal implosive | `\texthtbardotlessj` |
| ɠ | voiced velar implosive | `\texthtg` |
| ʛ | voiced uvular implosive | `\texthtscg` |
| ʼ | ejective mark | — |
| pʼ | bilabial ejective | — |
| tʼ | alveolar ejective | — |
| kʼ | velar ejective | — |
| sʼ | alveolar fricative ejective | — |

### Affricates

| Symbol | Name | LaTeX (`tipa`) |
| :---: | --- | --- |
| t͡s | voiceless alveolar affricate | `\t{ts}` |
| d͡z | voiced alveolar affricate | `\t{dz}` |
| t͡ʃ | voiceless postalveolar affricate | — |
| d͡ʒ | voiced postalveolar affricate | — |
| t͡ɕ | voiceless alveolo-palatal affricate | — |
| d͡ʑ | voiced alveolo-palatal affricate | — |
| ʈ͡ʂ | voiceless retroflex affricate | — |
| ɖ͡ʐ | voiced retroflex affricate | — |
| p͡f | voiceless labiodental affricate | `\t{pf}` |
| b͡v | voiced labiodental affricate | `\t{bv}` |
| t͡θ | voiceless dental affricate | — |
| d͡ð | voiced dental affricate | — |
| t͡ɬ | voiceless alveolar lateral affricate | — |
| d͡ɮ | voiced alveolar lateral affricate | — |
| k͡x | voiceless velar affricate | `\t{kx}` |
| q͡χ | voiceless uvular affricate | — |

### Other

| Symbol | Name | LaTeX (`tipa`) |
| :---: | --- | --- |
| ʍ | voiceless labial-velar fricative | `\textturnw` |
| w | voiced labial-velar approximant | type `w` |
| ɥ | voiced labial-palatal approximant | `\textturnh` |
| ʜ | voiceless epiglottal fricative | `\textsch` |
| ʢ | voiced epiglottal fricative | `\textbarrevglotstop` |
| ʡ | epiglottal plosive | `\textbarglotstop` |
| ɕ | voiceless alveolo-palatal fricative | `\textctc` |
| ʑ | voiced alveolo-palatal fricative | `\textctz` |
| ɺ | alveolar lateral flap | `\textturnlonglegr` |
| ɧ | simultaneous ʃ and x | `\texththeng` |
| ˈ | primary stress | `\textprimstress` |
| ˌ | secondary stress | `\textsecstress` |
| ː | long | `\textlengthmark` |
| ˑ | half-long | `\texthalflength` |
| . | syllable break | type `.` |
| ◌͡◌ | tie bar (joins two symbols) | — |

## Implementation details

The app lives in `phonetic-alphabet-study-tool/`. It is a single client-side page; nothing runs on a server.

| File | Role |
| --- | --- |
| `lib/ipa.ts` | The symbol data: each category (one tab) with each symbol's name, `tipa` command and, where needed, a display form (the tie bar is shown as ◌͡◌). Affricates are built from their two parts joined by U+0361 COMBINING DOUBLE INVERTED BREVE. |
| `lib/latex.ts` | Converts LaTeX to IPA. The command table is built from `lib/ipa.ts`, plus the Greek aliases. `latexToIpa` follows LaTeX's rules for where a command name ends and leaves a command at the very end alone, since it may still be being typed; `finishLatex` also converts that last one. `\t{ab}` adds a tie bar and `\c{c}` gives ç. |
| `app/page.tsx` | The page: the input, the tabs and the symbol grid. Each change is converted on both sides of the caret so the caret stays in place. Clicking a symbol inserts it at the caret. Enter finishes any pending command and plays the text. |
| `app/SymbolCell.tsx` | One cell of the symbol grid. While the pointer is over it, or it has keyboard focus, it types out the symbol's LaTeX command one character at a time (every 40 ms) with a blinking caret; with the system's reduced-motion setting on, the command appears at once. Symbols with no command keep showing the symbol. |
| `lib/useTypingPlaceholder.ts` | The input's placeholder. After the input has sat empty for `IDLE_DELAY_MS` (40 s), it types and deletes each entry of `PLACEHOLDER_WORDS` in turn, looping, until something is typed; then the wait starts again. The delay, the word list and the typing, deleting and pause speeds are constants at the top of the file. With reduced motion on, whole words are shown in turn. |
| `lib/speech.ts` | Speaks IPA with eSpeak NG (see below). |
| `app/layout.tsx`, `app/globals.css` | Fonts and colours. The site font is [Roboto Slab](https://fonts.google.com/specimen/Roboto+Slab); IPA symbols it lacks, including the tie bar, fall back to a subset of Noto Serif kept in `app/fonts/noto-serif-ipa.woff2` (SIL Open Font License, `app/fonts/OFL.txt`). |

### Audio

Pressing Enter speaks the IPA with eSpeak NG, compiled to WebAssembly (npm package [`espeak-ng`](https://www.npmjs.com/package/espeak-ng)). `scripts/copy-espeak.mjs` copies it into `public/espeak/` on `npm install`, `npm run dev` and `npm run build`, and the browser loads it the first time you press Enter (about 18 MB).

eSpeak doesn't read IPA. It reads its own phoneme codes, and each language voice has its own set. `lib/espeak-map.json` lists, for each IPA sound, the code in each voice that eSpeak itself reports as that sound (via `--ipa`). `lib/speech.ts`:

1. splits the text into the longest sounds in the map (tie bars removed), plus stress marks, spaces and syllable breaks;
2. groups the sounds into as few runs as possible, each run spoken by the voice that can say the longest stretch from that point, English voices first;
3. synthesizes each run to a WAV file with eSpeak's phoneme input (`[[...]]`) and plays them back to back with the Web Audio API.

Symbols with no matching sound in this eSpeak build are skipped and listed under the input: the clicks (ʘ ǀ ǃ ǂ ǁ), the implosives ɓ ʄ ɠ ʛ, the ejective mark ʼ, and ɞ ɥ ɦ ɧ ɮ ɰ ɱ ɶ ɺ ʏ ʙ ʜ ʟ ʡ ʢ ⱱ ˑ. Affricates with no single eSpeak sound (such as b͡v or t͡θ) are played as their two parts.

## Development details

### Requirements

- [Node.js](https://nodejs.org) 22 (the version the deploy workflow uses) and npm.
- Next.js 16, React 19, Tailwind CSS 4 and TypeScript 5 are installed by npm (see `package.json`).

### Commands

Run these in `phonetic-alphabet-study-tool/`:

```bash
npm install
```

```bash
npm run dev
```

Starts the development server at http://localhost:3000.

```bash
npm run build
```

Writes the static site to `out/` (`output: "export"` in `next.config.ts`).

```bash
npm start
```

Serves `out/` locally.

```bash
npm run lint
```

If Enter reports that the speech engine files are missing, stop the dev server and run `npm install` again: `public/espeak/` is generated and not committed.

### Project layout

```
.github/workflows/deploy-pages.yml   GitHub Pages deployment
phonetic-alphabet-study-tool/
  app/                               page, layout, styles, fonts
  lib/                               IPA data, LaTeX conversion, speech
  scripts/copy-espeak.mjs            copies eSpeak NG into public/espeak/
  scripts/espeak-map/                regenerates lib/espeak-map.json
```

### Adding a symbol

Add it to the right category in `lib/ipa.ts`, with its `tipa` command as `latex` if it has one; the LaTeX conversion picks the command up automatically. For it to be spoken, it also needs an entry in `lib/espeak-map.json`.

### Regenerating the eSpeak map

`scripts/espeak-map/probe.cjs` uses Playwright to run eSpeak NG (served from `public/espeak/` at http://localhost:3124) and record the IPA that each voice prints for each of its phoneme codes. `scripts/espeak-map/build-map.py` then keeps the sounds made of symbols from `lib/ipa.ts` and writes `lib/espeak-map.json`. Usage is described at the top of each script.

### Hosting on GitHub Pages

`.github/workflows/deploy-pages.yml` builds the app and publishes it to GitHub Pages on every push to `main` (it can also be started by hand from the Actions tab).

One-time setup: in the repository on GitHub, go to **Settings → Pages**, and under **Build and deployment → Source** choose **GitHub Actions**. The site is then published at `https://<your-username>.github.io/phonentic-alphabet-study-tool/`.

Locally the site runs from `/`; on Pages the workflow sets `PAGES_BASE_PATH` to the repository's sub-path, which `next.config.ts` uses as the base path.

### Colours

[Realtime Colours](https://www.realtimecolors.com/?colors=f5f7ea-070803-cddda0-2e813f-59c399&fonts=Inter-Inter)

| Category | Hex Code |
| ---------- | -------- |
| Text | #f5f7ea |
| Background | #070803 |
| Primary | #cddda0 |
| Secondary | #2e813f |
| Accent | #59c399 |

### Licence

This repository is licensed under GPL-3.0 (see `LICENSE`). eSpeak NG is licensed under GPL-3.0-or-later, which matters if you distribute this app.
