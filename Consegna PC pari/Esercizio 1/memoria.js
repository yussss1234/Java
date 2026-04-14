let numeriEstratti = [];
let contatore = 0;

function gioco() {
    if (contatore < 3) {
        // 1. Genera numero casuale tra 10 e 99 inclusi
        let n = Math.floor(Math.random() * (99 - 10 + 1)) + 10;
        numeriEstratti.push(n);

        // 2. Mostra il numero nella pagina (non in un pop-up)
        document.getElementById("numero").textContent = n;

        // 3. Stampa in console
        console.log("Numero estratto: " + n);

        // 4. Aspetta 2 secondi, svuota e ripeti
        setTimeout(function() {
            document.getElementById("numero").textContent = ""; // Svuota contenuto
            contatore++;
            gioco(); // Ricorsione per la volta successiva
        }, 2000);

    } else {
        // 5. Dopo le 3 volte, chiedi i numeri all'utente
        controllaRisultati();
    }
}

function controllaRisultati() {
    let indovinati = true;

    for (let i = 0; i < 3; i++) {
        let risposta = prompt("Inserisci il " + (i + 1) + "° numero che hai visto:");
        
        // Verifichiamo se la risposta corrisponde al numero estratto
        if (parseInt(risposta) !== numeriEstratti[i]) {
            indovinati = false;
        }
    }

    // 6. Comunica se ha vinto o perso
    if (indovinati) {
        alert("Complimenti! Hai vinto, la tua memoria è ottima.");
    } else {
        alert("Hai perso! I numeri erano: " + numeriEstratti.join(", "));
    }
}