# Viaggi

App in React e TypeScript con json-server, per chi organizza i suoi viaggi: si sfogliano le mete, se ne aggiungono di nuove e si compone il prossimo viaggio.

## Tema

**Viaggi.** La scelta che resta passando da una pagina all'altra è il prossimo viaggio, gestito con il Context. L'intestazione mostra su tutte le pagine le notti e il budget totali.

## Come si avvia

Serve [Node.js](https://nodejs.org/).

1. Clonare il repository e installare le dipendenze:

   ```bash
   git clone [https://github.com/PaulBrown30/PROGETTO_14_DICEMBRE_REACT.git]
   npm install
   ```

2. Nel terminale, avviare json-server e l'app (i dati sono in `db.json`, con le collezioni `destinations` e `countries`):

   ```bash
   npm run dev
   ```

3. Aprire l'indirizzo mostrato nel terminale (`http://localhost:5173`).

## Punti dei livelli completati

### Base

- [x] Creazione, lettura, modifica ed eliminazione delle mete, sul server
- [x] Pagine per lista, aggiunta, dettaglio con modifica, indirizzo inesistente e meta inesistente, con intestazione comune
- [x] Un solo form per aggiungere e modificare, con un messaggio sotto ogni campo sbagliato
- [x] Stato di caricamento e invio visibile, senza doppi clic sui bottoni
- [x] Prossimo viaggio: aggiunta e rimozione delle mete, senza doppioni, con totali nell'intestazione
- [x] Nessun `any` e `npm run build` senza errori

### Medio

- [x] Ricerca per città salvata nell'indirizzo
- [x] Caricamento, errore e lista in un solo stato, con «Riprova» se il server è spento
- [x] Messaggio se salvataggio o eliminazione falliscono, con la lista invariata
- [x] Paese scelto da una tendina e mostrato nella lista e nel dettaglio
- [x] Totali aggiornati quando una meta del viaggio viene modificata o eliminata

### Pro

- [x] Ordinamento per città e budget, con pagine da 10 mete chieste al server
- [x] Filtro per paese salvato nell'indirizzo
- [x] Il viaggio resta anche ricaricando la pagina
- [x] Eliminazione immediata, con ripristino della meta se il server dà errore
- [x] Tema chiaro e scuro


