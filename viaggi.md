# Viaggi

Un'app per chi organizza i suoi viaggi: sfoglia le mete, ne aggiunge di nuove e compone il prossimo viaggio.

Le regole comuni (consegna, revisione del compagno, uso dell'AI) sono nel testo del compito su Classroom.

## I dati

Scaricate `viaggi.json`, rinominatelo `db.json` e mettetelo nel progetto. Ha due collezioni.

**`destinations`**, le mete (12):

| Campo | Cosa vuol dire |
| ----- | -------------- |
| `city` | la città |
| `nights` | quante notti ci si resta |
| `budget` | quanto si pensa di spendere, in euro |
| `visited` | se ci siete già stati |
| `countryId` | l'id del suo paese |

**`countries`**, i paesi (5): ognuno ha un `name`, come «Italia» o «Spagna».

## La scelta: il prossimo viaggio

Dalla lista si aggiunge una meta al prossimo viaggio e la si toglie. La stessa meta non entra due volte, e nella lista
si vede quali mete ci sono già. Nell'intestazione, su tutte le pagine, quante notti e quanto budget fa il viaggio in
tutto. Passando da una pagina all'altra il viaggio resta com'era.

## Base: per presentarlo

- le mete si creano, si vedono, si modificano e si eliminano, sempre sul server
- almeno tre pagine: la lista, l'aggiunta, il dettaglio con la modifica; un'intestazione su tutte; una pagina per un
  indirizzo che non esiste e per una meta che non esiste
- un solo form per aggiungere e modificare, con un messaggio sotto ogni campo sbagliato: almeno la città vuota, notti
  che non sono un numero maggiore di zero, un budget negativo
- mentre i dati arrivano o partono si vede, e un bottone non si può premere due volte
- il prossimo viaggio, come descritto sopra
- niente `any`, e `npm run build` senza errori

## Medio

- una ricerca per città che finisce nell'indirizzo: copiando il link si riapre la stessa lista
- caricamento, errore e lista in un solo stato; con json-server spento, un messaggio e «Riprova»
- se un salvataggio o un'eliminazione non va a buon fine, un messaggio lo dice e la lista resta com'era
- il paese si sceglie nel form da una tendina, e il suo nome si vede nella lista e nel dettaglio
- il viaggio resta giusto: se modificate le notti o il budget di una meta che c'è dentro, i totali nell'intestazione
  cambiano; se ne eliminate una, esce dal viaggio e dai totali

## Pro

- ordinamento per città e per budget, e pagine da 10 mete, chieste al server
- un filtro per paese, anche questo nell'indirizzo
- il viaggio resta anche ricaricando la pagina
- eliminare è immediato, e se il server risponde con un errore la meta torna al suo posto
- tema chiaro e scuro
- un'idea vostra che non abbiamo visto in classe: ditemela prima di iniziarla. Per esempio, un budget massimo per il
  viaggio, con l'intestazione che avvisa quando lo superate

## La presentazione

Lunedì 14 dicembre, 8 minuti:

1. il tema, in una frase
2. l'app dal vivo: create, modificate ed eliminate una meta; mettete tre mete nel viaggio e cambiate pagina;
   modificate il budget di una di queste, poi eliminatene una; alla fine spegnete json-server
3. un bug che vi ha trovato il compagno, e come l'avete corretto
4. un pezzo di codice di cui siete contenti e uno che rifareste diverso
5. le mie domande sul codice
