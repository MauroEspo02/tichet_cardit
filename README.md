# Tichet Cardit — Europa 1910

Gioco originale di collegamenti ferroviari a 2–5 giocatori, con tabellone PC e controller privati su smartphone. Non è un prodotto ufficiale Ticket to Ride e non riproduce il tabellone o gli asset del gioco commerciale.

## Partita locale (consigliata come Risikamm)

1. Estrai la cartella ZIP per intero. Installa **Node.js 22 LTS o superiore** se non lo hai già (https://nodejs.org/). Nessun `npm install` richiesto: il gioco non ha dipendenze esterne.
2. Windows: doppio clic su `Avvia-Tichet-Cardit.bat`. Mac: doppio clic su `Avvia-Tichet-Cardit.command` oppure da Terminale `cd` nella cartella e `npm start` (anche Linux).
3. Apri `http://localhost:8080/board` sul PC, se non si è aperto automaticamente; lascia il terminale aperto.
4. Collega tutti i telefoni alla stessa Wi-Fi del computer. Inquadra il QR sul tabellone e inserisci il nome. Se ci sono più adattatori di rete, scegli l'indirizzo locale corretto nel campo del QR. In caso di richiesta del firewall, consenti a Node.js di comunicare sulla **rete privata**. Non serve aprire porte sul router.
5. Tutti premono «Sono pronto». Il primo giocatore (capotreno) avvia dal suo telefono. Il computer mostra soltanto la plancia, punteggi, turni, eventi e stato pubblico.
6. Ogni telefono ha le sezioni Pesca, Mappa, Carte e Viaggi. Seleziona almeno due biglietti iniziali. I tuoi avversari non vedono mano né destinazioni.

Il server verifica i turni, le carte e le tratte prima di accettare una mossa. Salva le partite nel file locale `.rooms.json`, che resta sul PC; il browser del telefono conserva la propria sessione. Il QR non contiene le credenziali private. Se chiudi e riapri il link sullo stesso telefono, normalmente torni al tuo giocatore. Se cambi browser o cancelli i dati locali, perdi quel collegamento.

## Variante originale

42 città, 73 tratte, 36 biglietti. Si parte con 45 vagoni e 4 carte. Ogni turno scegli una mossa: due pescate (la locomotiva scoperta vale entrambe), costruire una tratta con carte dello stesso colore, oppure nuovi biglietti (almeno uno va conservato). Le tratte da 1–5 vagoni valgono 1/2/4/7/10 punti; i jolly sostituiscono carte colorate. Le destinazioni completate aggiungono punti, le incomplete li sottraggono. A 2 vagoni residui scatta l'ultimo giro, oppure la partita termina quando tutte le tratte sono occupate o tutti passano consecutivamente. Non sono inclusi tunnel, stazioni, traghetti speciali o bonus del percorso più lungo. Punteggi automatici e nuova partita dal capotreno.

## Sviluppo

`npm start` avvia il server locale. `npm test` esegue test API e simulazione completa. `npm run build` crea il Worker per l'hosting con D1 (la versione hosted richiede accesso al sito privato).

- `public/` — Board e Controller, grafica, mappe e renderer dei treni.
- `server/` — stato, regole, API e adattatori locale/cloud.
- `tests/` — test multiplayer.

**Crediti:** confini e coste Natural Earth 1:110m (pubblico dominio), https://www.naturalearthdata.com/; QRCode per JavaScript di Kazuhiko Arase (MIT, codice e licenza in `vendor/QRCode`). Grafica originale e treni disegnati proceduralmente; non sono stati utilizzati modelli proprietari.
