let voti = [];

function aggiungiVoto() {
    // Richiesta voto con pop-up
    let input = prompt("Inserisci un voto (da 1 a 10):");
    let voto = parseFloat(input);

    // Validazione: deve essere un numero, tra 1 e 10, e l'input non deve essere vuoto
    if (isNaN(voto) || voto < 1 || voto > 10 || input === "") {
        alert("Errore: inserire un valore numerico compreso tra 1 e 10!");
    } else {
        voti.push(voto);
        aggiornaPagina();
    }
}

function svuotaVoti() {
    // Chiedere conferma prima di procedere
    if (confirm("Sei sicuro di voler rimuovere tutti i voti?")) { 
        voti = [];
        aggiornaPagina();
    }
}

function aggiornaPagina() {
    let contenitore = document.getElementById("lista-voti");
    let displayMedia = document.getElementById("valore-media");
    
    // Svuota la visualizzazione attuale
    contenitore.innerHTML = "";

    let somma = 0;

    // Disegna i quadratini dei voti e calcola la somma
    voti.forEach(v => {
        let div = document.createElement("div");
        div.className = "voto-box";
        div.textContent = v;
        contenitore.appendChild(div);
        somma += v;
    });

    // Calcola e arrotonda la media alla seconda cifra decimale
    let media = 0;
    if (voti.length > 0) {
        media = somma / voti.length;
    }
    
    displayMedia.textContent = media.toFixed(2);
}