# Tip Calculator (React)

Interakcyjny kalkulator napiwków zbudowany w React i Vite. Aplikacja
umożliwia szybkie obliczanie kwoty napiwku, sumy rachunku oraz udziału na
osobę przy podanej liczbie uczestników.

## Wymagania

- [Node.js](https://nodejs.org/) w wersji 18 lub nowszej (zalecane LTS)
- Menedżer pakietów `npm`, `pnpm` lub `yarn`

## Instalacja

```bash
npm install
```

## Dostępne skrypty

W katalogu projektu można uruchomić następujące komendy:

### `npm run dev`

Uruchamia serwer deweloperski Vite z funkcją hot-module reload.
Po uruchomieniu aplikacja jest dostępna pod adresem
[http://localhost:5173](http://localhost:5173).

### `npm run build`

Buduje zoptymalizowaną wersję aplikacji do folderu `dist`.

### `npm run preview`

Uruchamia serwer statyczny prezentujący wynik komendy `build`.

### `npm run lint`

Analizuje projekt z wykorzystaniem ESLint i reguł dedykowanych dla React.

## Struktura projektu

```
├── public/
│   └── vite.svg
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── assets/
│   │   └── react.svg
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Konfiguracja ESLint

Projekt korzysta z nowego, płaskiego formatu konfiguracji ESLint 9 oraz
zestawu reguł przygotowanych dla React 18 i Vite. W razie potrzeby można
rozszerzyć konfigurację w pliku `eslint.config.js`.

## Licencja

Projekt udostępniany jest na licencji MIT.
