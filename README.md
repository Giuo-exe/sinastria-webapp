# Sinastria Webapp

Webapp React/Vite per visualizzare temi natali, sinastrie, geometrie zodiacali, scoring relazionale e cielo AR.

Il progetto include due report demo:

- Niccolò & Elena, costruito con il contratto Hermes v2.
- Giulio & Nives, report di sviluppo precedente.

## Avvio locale

```powershell
npm install
npm run dev
```

La webapp viene esposta su `http://localhost:5174` e sulla rete locale tramite `0.0.0.0`.

## Build

```powershell
npm run build
npm run preview
```

## Collegare Hermes

La webapp legge sempre i report locali in `src/data/reportCatalog.js`.

Se viene impostata la variabile:

```text
VITE_REPORT_API_URL=https://api.example.com
```

prova anche a caricare:

```text
GET https://api.example.com/reports
```

La risposta puo essere un array di report oppure:

```json
{ "reports": [] }
```

Il formato completo e descritto in:

- `docs/sinastry-ai-agent-skill.md`
- `docs/hermes-integration.md`
- `docs/hermes-report-contract.schema.json`

## Deploy GitHub e Vercel

```powershell
git init
git add .
git commit -m "Initial Sinastria Webapp"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Su Vercel:

1. Importare il repository GitHub.
2. Lasciare framework `Vite`.
3. Build command `npm run build`.
4. Output directory `dist`.
5. Aggiungere `VITE_REPORT_API_URL` solo quando l'API di lettura e disponibile.

Non inserire token segreti in variabili che iniziano con `VITE_`: vengono incluse nel bundle del browser.
