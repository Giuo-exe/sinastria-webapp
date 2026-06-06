# Integrazione Hermes, database e Vercel

## Architettura consigliata

```text
Utente -> Hermes su Raspberry Pi 5
       -> calcolo e validazione report v2
       -> POST HTTPS autenticato verso API/database
       -> Vercel serve la webapp
       -> GET HTTPS dei report gia validati
```

La webapp non dovrebbe contattare direttamente il Raspberry tramite HTTP locale: fuori casa il dispositivo non e raggiungibile, HTTPS e permessi browser diventano fragili e si espone inutilmente Hermes.

## Contratto API minimo

### Elenco report

```http
GET /reports
```

Risposta:

```json
{
  "reports": [
    {
      "id": "syn_subject-a_subject-b_2026_06_06",
      "schemaVersion": "2.0.0",
      "reportType": "synastry_full"
    }
  ]
}
```

Gli oggetti devono essere report completi conformi a `hermes-report-contract.schema.json`.

### Scrittura da Hermes

```http
POST /reports
Authorization: Bearer HERMES_WRITE_TOKEN
Content-Type: application/json
```

Il server deve:

1. Validare il JSON.
2. Rifiutare ID duplicati oppure applicare una policy di versione esplicita.
3. Verificare che la somma dei pesi coincida con `sezioni[].punti`.
4. Verificare riferimenti tra geometrie, punti e aspetti.
5. Salvare il report e il timestamp server-side.

## Variabili

Raspberry Pi:

```text
REPORT_API_URL=https://api.example.com
HERMES_WRITE_TOKEN=segreto-server-side
```

Vercel:

```text
VITE_REPORT_API_URL=https://api.example.com
```

Il token di scrittura resta soltanto sul Raspberry o nel backend. Non deve mai essere una variabile `VITE_`.

## CORS

L'API di lettura deve consentire almeno:

```text
https://tuo-progetto.vercel.app
http://localhost:5174
```

Per la scrittura di Hermes, CORS non e necessario se il client e un processo server-side sul Raspberry.

## Flusso Hermes

1. Riceve posizioni, case e impostazioni.
2. Normalizza le longitudini.
3. Calcola aspetti, overlay, stellium e geometrie.
4. Produce evidenze tecniche.
5. Genera testi caldi e non fatalisti usando solo le evidenze.
6. Costruisce il report UI v2.
7. Valida il report contro lo schema.
8. Invia il JSON all'API.

## Stato attuale

La webapp e gia pronta a leggere `GET /reports` quando `VITE_REPORT_API_URL` e configurata. Il repository non contiene ancora un database o un endpoint di scrittura: questa separazione permette di scegliere in seguito Supabase, Postgres con API, oppure un backend Vercel senza riscrivere la UI.
