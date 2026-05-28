const domande = [
    {
        domanda: "Nel 2023, a quanto sono ammontati i ricavi globali dell'industria dei videogiochi rispetto a cinema e musica?",
        opzioni: [
            "Circa 33 miliardi di dollari per i videogiochi e 184 miliardi per il cinema",
            "Circa 184 miliardi di dollari per i videogiochi, superando nettamente cinema (33 mld) e musica (28 mld)",
            "Circa 28 miliardi di dollari totali suddivisi equamente tra i tre settori",
            "I ricavi dei videogiochi sono rimasti inferiori a quelli della musica registrata"
        ],
        indiceCorretto: 1
    },
    {
        domanda: "Secondo i dati IIDEA riportati nella dispensa, qual è la situazione del gaming in Italia?",
        opzioni: [
            "Circa 5 milioni di giocatori, con un'età media molto bassa (14-16 anni)",
            "Circa 17 milioni di giocatori attivi, con un'età media di 31 anni e il 42% di donne",
            "Il gaming è un fenomeno prettamente maschile che coinvolge solo il 10% delle donne",
            "Ci sono 3 milioni di giocatori attivi totali e nessuno spettatore di eSport"
        ],
        indiceCorretto: 1
    },
    {
        domanda: "Quale videogioco, uscito nel 1993, ha inventato il genere FPS scatenando il primo panico morale?",
        opzioni: ["Pong", "Super Mario Bros", "Doom", "Final Fantasy VII"],
        indiceCorretto: 2
    },
    {
        domanda: "Che cos'è il Variable Ratio Reinforcement Schedule (VRRS) citato nelle dispense?",
        opzioni: [
            "Un algoritmo per migliorare il frame rate nei giochi in realtà virtuale",
            "Un sistema di abbonamento mensile introdotto negli anni 2000",
            "Un meccanismo psicologico basato su ricompense imprevedibili che crea comportamenti resistenti all'estinzione",
            "Una tecnica di calibrazione della difficoltà per non frustrare il giocatore"
        ],
        indiceCorretto: 2
    },
    {
        domanda: "Quale ormone viene definito come 'l'ormone dell'anticipazione del piacere' e si attiva con l'incertezza?",
        opzioni: ["Serotonina", "Dopamina", "Cortisolo", "Adrenalina"],
        indiceCorretto: 1
    },
    {
        domanda: "In quale stato si trova il giocatore quando affronta un ciclo di sfide calibrato per essere stimolante e non frustrante?",
        opzioni: ["Stato di Flow", "Stato di FOMO", "Fase Disperata", "Fase Critica"],
        indiceCorretto: 0
    },
    {
        domanda: "Quale criterio temporale minimo stabilisce l'OMS (ICD-11) per diagnosticare il Gaming Disorder?",
        opzioni: ["Una durata del comportamento disfunzionale di almeno 1 mese", "Una durata di almeno 6 mesi", "Una durata di almeno 12 mesi", "Basta una settimana di gioco intensivo"],
        indiceCorretto: 2
    },
    {
        domanda: "Cosa emerge dal consenso scientifico attuale riguardo alla questione dei videogiochi violenti?",
        opzioni: [
            "Esiste una dimostrazione certa che sparare nei giochi causi stragi di massa",
            "I paesi con più gaming hanno tassi di criminalità violenta molto più alti degli USA",
            "Non esiste un'evidenza robusta che causino violenza reale; i fattori ambientali e sociali spiegano molto meglio l'aggressività",
            "I laboratori scientifici hanno confermato l'effetto contagio nel 100% dei casi"
        ],
        indiceCorretto: 2
    },
    {
        domanda: "Quali sono i tre elementi costitutivi giuridici che definiscono il gioco d'azzardo?",
        opzioni: [
            "Uso di PC, pagamento con carta, classifica online",
            "Posta in gioco di valore economico reale, aleatorietà dell'esito, prevalenza del caso sul talento",
            "Presenza di minorenni, free-to-play, acquisti estetici",
            "Grafica 3D, microtransazioni, vincita di skin"
        ],
        indiceCorretto: 1
    },
    {
        domanda: "Nel 2022 in Italia, a quanto sono ammontate rispettivamente la raccolta lorda e la spesa netta (perdite)?",
        opzioni: [
            "Raccolta lorda di circa 14 miliardi e perdite di 2 miliardi",
            "Raccolta lorda di circa 19 miliardi e perdite di 136 miliardi",
            "Raccolta lorda di circa 136 miliardi di euro e spesa netta (perdite) di circa 19 miliardi",
            "Le perdite sono state pari a zero grazie alle vincite collettive"
        ],
        indiceCorretto: 2
    },
    {
        domanda: "Cosa sono le loot box dal punto di vista economico e del game design?",
        opzioni: [
            "Scatole totalmente gratuite che contengono sempre l'oggetto esatto scelto dall'utente",
            "Contenuti a pagamento che offrono ricompense casuali (probabilità di rari 1-3%) sfruttando il meccanismo VRRS",
            "I premi finali che si ottengono superando i tornei professionistici di eSport",
            "Un sistema introdotto dal Decreto Dignità per limitare l'uso degli smartphone"
        ],
        indiceCorretto: 1
    },
    {
        domanda: "In quale periodo è esploso il fenomeno dello 'Skin gambling' legato ai mercati grigi e ai siti terzi non ufficiali?",
        opzioni: ["Tra il 1972 e il 1985", "Tra il 1994 e il 2004", "Tra il 2015 e il 2020", "È iniziato solo a partire dal 2025"],
        indiceCorretto: 2
    },
    {
        domanda: "Quale importante sanzione e restrizione ha introdotto in Italia il Decreto Dignità (D.L. 87/2018)?",
        opzioni: [
            "L'obbligo di inserire le progress bars nei giochi d'azzardo",
            "Il divieto totale di pubblicità per il gioco d'azzardo su qualsiasi mezzo, con multe fino a 500.000 euro",
            "La chiusura totale dei servizi SerD territoriali",
            "La legalizzazione dei siti di skin gambling senza licenza"
        ],
        indiceCorretto: 1
    },
    {
        domanda: "Che cos'è la 'fallacia del giocatore' legata al vantaggio della casa?",
        opzioni: [
            "Credere che dopo 10 uscite del rosso debba per forza uscire il nero, ignorando che ogni girata è statisticamente indipendente",
            "Calcolare correttamente l'RTP di una slot machine sul lungo periodo",
            "Capire che il valore atteso di 1€ giocato alla roulette europea è pari a -0,027€",
            "Pensare che le microtransazioni siano una forma di investimento economico sicuro"
        ],
        indiceCorretto: 0
    },
    {
        domanda: "Quale percentuale di giovani italiani tra i 14 e i 17 anni gioca online in denaro nonostante i divieti?",
        opzioni: ["Meno dello 0.5%", "Circa l'1%", "Circa il 7%", "Più del 50%"],
        indiceCorretto: 2
    }
];

let indiceDomandaCorrente = 0;
let punteggio = 0;

const schermataIniziale = document.getElementById("start-screen");
const schermataQuiz = document.getElementById("quiz-screen");
const schermataRisultato = document.getElementById("result-screen");

const pulsanteInizia = document.getElementById("start-btn");
const pulsanteVerifica = document.getElementById("submit-btn");
const pulsanteProssima = document.getElementById("next-btn");
const pulsanteRiavvia = document.getElementById("restart-btn");

const testoProgresso = document.getElementById("progress");
const testoDomanda = document.getElementById("question-text");
const contenitoreOpzioni = document.getElementById("options-box");
const riquadroFeedback = document.getElementById("feedback");
const testoPunteggio = document.getElementById("score-text");

pulsanteInizia.addEventListener("click", iniziaQuiz);
pulsanteVerifica.addEventListener("click", controllaRisposta);
pulsanteProssima.addEventListener("click", vaiADomandaSuccessiva);
pulsanteRiavvia.addEventListener("click", riavviaQuiz);

function iniziaQuiz() {
    schermataIniziale.classList.add("hidden");
    schermataQuiz.classList.remove("hidden");
    indiceDomandaCorrente = 0;
    punteggio = 0;
    caricaDomanda();
}

function caricaDomanda() {
    riquadroFeedback.classList.add("hidden");
    riquadroFeedback.className = "hidden"; 
    pulsanteProssima.classList.add("hidden");
    pulsanteVerifica.classList.remove("hidden");
    pulsanteVerifica.disabled = false;

    const domandaCorrente = domande[indiceDomandaCorrente];

    testoProgresso.innerText = `Domanda ${indiceDomandaCorrente + 1} di ${domande.length}`;
    testoDomanda.innerText = domandaCorrente.domanda;

    contenitoreOpzioni.innerHTML = "";
    domandaCorrente.opzioni.forEach((opzione, indice) => {
        const etichetta = document.createElement("label");
        etichetta.className = "option-label";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quiz-option";
        radio.value = indice;
        radio.style.marginRight = "10px";

        etichetta.appendChild(radio);
        etichetta.appendChild(document.createTextNode(opzione));
        contenitoreOpzioni.appendChild(etichetta);
    });
}

function controllaRisposta() {
    const radioSelezionato = document.querySelector('input[name="quiz-option"]:checked');

    if (!radioSelezionato) {
        alert("Seleziona una risposta prima di verificare!");
        return;
    }

    const indiceRispostaUtente = parseInt(radioSelezionato.value);
    const indiceRispostaCorretta = domande[indiceDomandaCorrente].indiceCorretto;

    pulsanteVerifica.disabled = true;
    const tuttiIRadio = document.querySelectorAll('input[name="quiz-option"]');
    tuttiIRadio.forEach(radio => radio.disabled = true);

    riquadroFeedback.classList.remove("hidden");
    if (indiceRispostaUtente === indiceRispostaCorretta) {
        riquadroFeedback.innerText = "Corretto! Ottimo lavoro.";
        riquadroFeedback.classList.add("correct");
        punteggio++;
    } else {
        const testoCorretto = domande[indiceDomandaCorrente].opzioni[indiceRispostaCorretta];
        riquadroFeedback.innerText = `Errato. La risposta corretta era: "${testoCorretto}"`;
        riquadroFeedback.classList.add("wrong");
    }

    pulsanteVerifica.classList.add("hidden");
    pulsanteProssima.classList.remove("hidden");
}

function vaiADomandaSuccessiva() {
    indiceDomandaCorrente++;

    if (indiceDomandaCorrente < domande.length) {
        caricaDomanda();
    } else {
        mostraRisultati();
    }
}

function mostraRisultati() {
    schermataQuiz.classList.add("hidden");
    schermataRisultato.classList.remove("hidden");
    testoPunteggio.innerText = `Hai risposto correttamente a ${punteggio} domande su ${domande.length}`;
}

function riavviaQuiz() {
    schermataRisultato.classList.add("hidden");
    iniziaQuiz();
}
