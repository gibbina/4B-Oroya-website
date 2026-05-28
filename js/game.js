let matriceGioco = [];
let simboloGiocatore = "X";
let simboloComputer = "O";
let giocatoreCorrente = "";
let numeroMosse = 0;
let partitaFinita = false;

inizializzaGioco();
function inizializzaGioco() {
    matriceGioco = [];
    numeroMosse = 0;
    partitaFinita = false;
    document.getElementById("griglia").innerHTML = "";
    document.getElementById("messaggioFinale").innerHTML = "";
    document.getElementById("bottoneRestart").style.display = "none";

    for(let i = 0; i < 15; i++) {
        matriceGioco[i] = [];
        for(let j = 0; j < 15; j++) {
            matriceGioco[i][j] = null;
            let bottone = document.createElement("button");
            bottone.className = "cella";
            bottone.id = "cella-" + i + "-" + j;
            bottone.onclick = function() {
                mossaGiocatore(i, j);
            };
            document.getElementById("griglia").appendChild(bottone);
        }
    }

    let numeroCasuale = Math.random();
    if(numeroCasuale < 0.5) {
        giocatoreCorrente = "Giocatore";
    }
    else {
        giocatoreCorrente = "Computer";
    }

    document.getElementById("messaggioTurno").innerHTML ="Inizia: " + giocatoreCorrente; 
    aggiornaContatore();

    if(giocatoreCorrente === "Computer") {
        setTimeout(mossaComputer, 500);
    }
}

function mossaGiocatore(i, j) {
    if(partitaFinita === true) {
        return;
    }
   if(giocatoreCorrente !== "Giocatore") {
        return;
    }
    if(matriceGioco[i][j] !== null) {
        return;
    }

    inserisciSimbolo(i, j, simboloGiocatore);

    if(controllaVittoria(i, j, simboloGiocatore) === true) {
        document.getElementById("messaggioFinale").innerHTML = "HA VINTO IL GIOCATORE!";
        alert("HA VINTO IL GIOCATORE!");
        terminaPartita();
        return;
    }
    if(controllaPareggio() === true) {
        document.getElementById("messaggioFinale").innerHTML ="PAREGGIO!";
        alert("PAREGGIO!");
        terminaPartita();
        return;
    }

    giocatoreCorrente = "Computer";
    document.getElementById("messaggioTurno").innerHTML ="Turno del Computer";
    mossaComputer();
}
function mossaComputer() {
    if(partitaFinita === true) {
        return;
    }
    let celleLibere = [];
    for(let i = 0; i < 15; i++) {
        for(let j = 0; j < 15; j++) {
            if(matriceGioco[i][j] === null) {
                celleLibere.push([i, j]);
            }
        }
    }
    let mossaIntelligente = trovaMossaIntelligente(simboloComputer);
    let riga;
    let colonna;
    if(mossaIntelligente !== null) {
        riga = mossaIntelligente[0];
        colonna = mossaIntelligente[1];
    }
    else {
        let mossaDifensiva = trovaMossaIntelligente(simboloGiocatore);
        if(mossaDifensiva !== null) {
            riga = mossaDifensiva[0];
            colonna = mossaDifensiva[1];
        }
    else {
        let indiceCasuale =
        Math.floor(Math.random() * celleLibere.length);
        riga = celleLibere[indiceCasuale][0];
        colonna = celleLibere[indiceCasuale][1];
    }
}
    
    inserisciSimbolo(riga, colonna, simboloComputer);

    if(controllaVittoria(riga, colonna, simboloComputer) === true) {
        document.getElementById("messaggioFinale").innerHTML ="HA VINTO IL COMPUTER!";
        alert("HA VINTO IL COMPUTER!");
        terminaPartita();
        return;
    }
    if(controllaPareggio() === true) {
        document.getElementById("messaggioFinale").innerHTML ="PAREGGIO!";
        alert("PAREGGIO!");
        terminaPartita();
        return;
    }

    giocatoreCorrente = "Giocatore";
    document.getElementById("messaggioTurno").innerHTML ="Turno del Giocatore";
}

function inserisciSimbolo(i, j, simbolo) {
    matriceGioco[i][j] = simbolo;
    let cella = document.getElementById("cella-" + i + "-" + j);
    cella.innerHTML = simbolo;
    cella.disabled = true;
    numeroMosse++;
    aggiornaContatore();
    console.log(matriceGioco);
}
function aggiornaContatore() {
    document.getElementById("contatore").innerHTML ="Numero mosse: " + numeroMosse;
}
function controllaVittoria(i, j, simbolo) {
    if(contaSimboli(i, j, 0, 1, simbolo) >= 5) {
        return true;
    }
    if(contaSimboli(i, j, 1, 0, simbolo) >= 5) {
        return true;
    }
    if(contaSimboli(i, j, 1, 1, simbolo) >= 5) {
        return true;
    }
    if(contaSimboli(i, j, 1, -1, simbolo) >= 5) {
        return true;
    }
    return false;
}
function trovaMossaIntelligente(simbolo) {
    for(let i = 0; i < 15; i++) {
        for(let j = 0; j < 15; j++) {
            if(matriceGioco[i][j] === null) {
                if(contaSimboli(i, j, 0, 1, simbolo) >= 4 ||
                   contaSimboli(i, j, 1, 0, simbolo) >= 4 ||
                   contaSimboli(i, j, 1, 1, simbolo) >= 4 ||
                   contaSimboli(i, j, 1, -1, simbolo) >= 4) {
                    return [i, j];
                }
            }
        }
    }
    return null;
}
function contaSimboli(i, j, direzioneRiga, direzioneColonna, simbolo) {
    let contatore = 1;
    let riga = i + direzioneRiga;
    let colonna = j + direzioneColonna;
    while(
        riga >= 0 &&
        riga < 15 &&
        colonna >= 0 &&
        colonna < 15 &&
        matriceGioco[riga][colonna] === simbolo
        ) 
        {
        contatore++;
        riga += direzioneRiga;
        colonna += direzioneColonna;
        }
    riga = i - direzioneRiga;
    colonna = j - direzioneColonna;
    while(
        riga >= 0 &&
        riga < 15 &&
        colonna >= 0 &&
        colonna < 15 &&
        matriceGioco[riga][colonna] === simbolo
        ) 
        {
        contatore++;
        riga -= direzioneRiga;
        colonna -= direzioneColonna;
        }
        return contatore;
    }
function controllaPareggio() {
    if(numeroMosse === 225) {
        return true;
    }
    return false;
}    
function terminaPartita() {
    partitaFinita = true;
    document.getElementById("bottoneRestart").style.display = "inline-block";
}
function ricominciaPartita() {
    inizializzaGioco();
}
