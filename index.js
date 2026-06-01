





window.onload = function(){ //gespeicherte werte übernehmen
    
  // // alle starten rot
  //   if(localStorage.getItem("save_WürfelImSpielAngr") != null){
  //       WürfelImSpielAngr = JSON.parse(localStorage.getItem("save_WürfelImSpielAngr"));
  //   } else {
  //       WürfelImSpielAngr = [false, false, false];
  //   }

  // // alle starten rot
  //   if(localStorage.getItem("save_WürfelImSpielVert") != null){
  //       WürfelImSpielVert = JSON.parse(localStorage.getItem("save_WürfelImSpielVert"));
  //   } else {
  //       WürfelImSpielVert = [false, false, false];
  //   }

  

    farbenSetzen();

    würfelErgebnisseAnzeigen();

    würfelImSpielSortieren();

    //Zahl Truppen insg anzeigen
    input_Truppen_Angr.value = alleVariablen.AnzahlTruppenAngr - alleVariablen.minusLetzteRundeAngr;
    input_Truppen_Vert.value = alleVariablen.AnzahlTruppenVert - alleVariablen.minusLetzteRundeVert;

    
    input_Truppen_Angr.value = alleVariablen.AnzahlTruppenAngr;
    input_Truppen_Vert.value = alleVariablen.AnzahlTruppenVert;

    input_allesAnzeigen();
}






function createPersistentStore(storageKey, initialState = {}) {
  // Werte aus localStorage laden oder initialState benutzen
  const saved = JSON.parse(localStorage.getItem(storageKey)) ?? initialState;

  // Hilfsfunktion, die Objekte/Arrays automatisch proxied
  const makeProxy = (obj) =>
    new Proxy(obj, {
      get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);

        // Falls value ein Objekt oder Array ist → auch proxien
        if (typeof value === "object" && value !== null) {
          return makeProxy(value);
        }

        return value;
      },
      set(target, prop, value) {
        const result = Reflect.set(target, prop, value);
        localStorage.setItem(storageKey, JSON.stringify(saved));
        return result;
      },
      deleteProperty(target, prop) {
        const result = Reflect.deleteProperty(target, prop);
        localStorage.setItem(storageKey, JSON.stringify(saved));
        return result;
      }
    });

  return makeProxy(saved);
}









const alleVariablen = createPersistentStore("test", {

  WürfelImSpielAngr : [false, false, false],
  WürfelImSpielVert : [false, false, false],
    
  gewürfelteZahlenAngr : [],
  gewürfelteZahlenVert : [],
    
  AnzahlTruppenAngr : 0,
  AnzahlTruppenVert : 0,

  minusLetzteRundeAngr : 0,
  minusLetzteRundeVert : 0,

  minusInsgesamtAngr : 0,
  minusInsgesamtVert : 0,
});



const buttonsAngr = Array.from(document.querySelectorAll(".buttons_Angr"));
const buttonsVert = Array.from(document.querySelectorAll(".buttons_Vert"));


const input_Truppen_Angr = document.getElementById("input_Truppen_Angr");
const input_Truppen_Vert = document.getElementById("input_Truppen_Vert");


const span_minusRunde_Angr = document.getElementById("span_minusRunde_Angr");
const span_minusRunde_Vert = document.getElementById("span_minusRunde_Vert");
const span_minusInsg_Angr = document.getElementById("span_minusInsg_Angr");
const span_minusInsg_Vert = document.getElementById("span_minusInsg_Vert");









// localStorage.setItem("", JSON.stringify());


//variablen für den notfall nochmal hier:


// var alleVariablen.gewürfelteZahlenVert = [];
// var alleVariablen.gewürfelteZahlenAngr = [];

  
// var alleVariablen.AnzahlTruppenVert = 0;
// var alleVariablen.AnzahlTruppenAngr = 0;




function zündeKonfettiAmElement(htmlElement, side) {
    // Holt die genauen Pixel-Koordinaten des Buttons auf dem Bildschirm
    const rect = htmlElement.getBoundingClientRect();

    // Berechnet die Mitte des Buttons im Verhältnis zur gesamten Bildschirmgröße
    const xMitte = (rect.left + rect.width / 2) / window.innerWidth;
    const yMitte = (rect.top + rect.height / 2) / window.innerHeight;

    // Konfetti genau dort explodieren lassen
    confetti({
      // --- MENGE & BEWEGUNG ---
      particleCount: 10,
      angle: 90,
      spread: 360,
      startVelocity: 5,
      decay: 0.9,
      gravity: 0,
      drift: 0,

      // --- POSITION & TIMING ---
      origin: { x: xMitte, y: yMitte },
      ticks: 150,                // Zahl | Lebensdauer der Schnipsel in Bildern, bevor sie sich komplett auflösen (höher = fliegen länger)

      // --- AUSSEHEN & FORMEN ---
      colors: side === 'Angr' ? ['#d84d4d', '#dd9f9f', '#dd7b2a'] : ['#5676cf', '#aadae9', '#5d72ec'],
      shapes: ['square', 'circle'],
      scalar: 1,

      // --- EXTRA FLAGS ---
      disableForReducedMotion: true,
      zIndex: 100
    });

}






//switch bei click Angr
buttonsAngr.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    // Zustand des Buttons umschalten
    alleVariablen.WürfelImSpielAngr[index] = !alleVariablen.WürfelImSpielAngr[index];

    // Farbe aktualisieren
    farbenSetzen();

    alleVariablen.gewürfelteZahlenAngr[index] = "";

    //Text resetten
    btn.textContent = "";

    console.log("Aktuelle Zustände:", alleVariablen.WürfelImSpielAngr);
  });
});

//switch bei click Vert
buttonsVert.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    // Zustand des Buttons umschalten
    alleVariablen.WürfelImSpielVert[index] = !alleVariablen.WürfelImSpielVert[index];

    // Farbe aktualisieren
    farbenSetzen();

    alleVariablen.gewürfelteZahlenVert[index] = "";

    //Text resetten
    btn.textContent = "";

    console.log("Aktuelle Zustände:", alleVariablen.WürfelImSpielVert);
  });
});







//würfeln button
document.getElementById("button_würfeln").addEventListener("click", () => {

  //resetten
    alleVariablen.minusLetzteRundeVert = 0;
    alleVariablen.minusLetzteRundeAngr = 0;
  
  //resetten
    alleVariablen.gewürfelteZahlenVert = [];
    alleVariablen.gewürfelteZahlenAngr = [];
    
  //Anzahl Truppen ablesen
    alleVariablen.AnzahlTruppenVert = input_Truppen_Vert.value;
    alleVariablen.AnzahlTruppenAngr = input_Truppen_Angr.value;

    // Wir entfernen bei JEDEM Würfel die Gewinner- und Verlierer-Klassen
    const alleWuerfel = document.querySelectorAll('.buttons_Angr, .buttons_Vert');
    alleWuerfel.forEach(wuerfel => {
        wuerfel.classList.remove('wuerfel-gewinner', 'wuerfel-verlierer');
    });



  würfelImSpielSortieren(); // Farben sortieren, damit die true Werte oben sind



  //würfeln für jeden würfelImSpiel
  //Vert
    for (let i = 0; i < alleVariablen.WürfelImSpielVert.filter(v => v === true).length; i++) {
      alleVariablen.gewürfelteZahlenVert.push(würfeln()); //i mal würfeln
    }

      alleVariablen.gewürfelteZahlenVert.sort((a, b) => b - a); //absteigend sortieren, größte oben

  //würfeln für jeden würfelImSpiel
  //Angr
    for (let i = 0; i < alleVariablen.WürfelImSpielAngr.filter(v => v === true).length; i++) {
    alleVariablen.gewürfelteZahlenAngr.push(würfeln()); //n mal würfeln
  }
  
    alleVariablen.gewürfelteZahlenAngr.sort((a, b) => b - a); //absteigend sortieren, größte oben



  //ergebnisse anzeigen
    würfelErgebnisseAnzeigen();


    // Zahlen vergleichen und Gewinner/Verlierer ermitteln
    for (let i = 0; i < 3; i++) {
      if(alleVariablen.gewürfelteZahlenAngr[i] != null & alleVariablen.gewürfelteZahlenVert[i] != null){
        if(alleVariablen.gewürfelteZahlenAngr[i] <= alleVariablen.gewürfelteZahlenVert[i]){
          alleVariablen.minusLetzteRundeAngr++;

          buttonsVert[i].classList.add('wuerfel-gewinner');
          buttonsAngr[i].classList.add('wuerfel-verlierer');
          zündeKonfettiAmElement(buttonsVert[i], 'Vert');
        }else{
          alleVariablen.minusLetzteRundeVert++;

          buttonsAngr[i].classList.add('wuerfel-gewinner');
          buttonsVert[i].classList.add('wuerfel-verlierer');
          zündeKonfettiAmElement(buttonsAngr[i], 'Angr');
        }
      }
    }


    
  //Zahl verlorene Truppen insg. anzeigen (roter span)
  //Angr
  alleVariablen.minusInsgesamtAngr += alleVariablen.minusLetzteRundeAngr;
  //Vert
  alleVariablen.minusInsgesamtVert += alleVariablen.minusLetzteRundeVert;



  //Zahl Truppen insg anzeigen
  input_Truppen_Angr.value = alleVariablen.AnzahlTruppenAngr - alleVariablen.minusLetzteRundeAngr;
  input_Truppen_Vert.value = alleVariablen.AnzahlTruppenVert - alleVariablen.minusLetzteRundeVert;

  input_allesAnzeigen();





  console.log("angr: " + alleVariablen.WürfelImSpielAngr + " vert: " + alleVariablen.WürfelImSpielVert);

  //farben ändern
  farbenSetzen();
});




input_Truppen_Angr.addEventListener("input", (e) => {
  if (e.isTrusted) { // nur echte Benutzereingaben
    alleVariablen.minusLetzteRundeAngr = 0;
    alleVariablen.minusInsgesamtAngr = 0;

    input_allesAnzeigen();
  }
});

input_Truppen_Vert.addEventListener("input", (e) => {
  if (e.isTrusted) { // nur echte Benutzereingaben
    alleVariablen.minusLetzteRundeVert = 0;
    alleVariablen.minusInsgesamtVert= 0;

    input_allesAnzeigen();
  }
});




function würfeln(){
    return Math.floor(Math.random() * 6) + 1;
}



function input_allesAnzeigen(){
  // für CSS, damit für 1-3 stellige Zahlen die Abstände von orangem Span zum roten Span passen
  document.documentElement.style.setProperty(
    '--span_minusRunde_left', 
    ((10 <= alleVariablen.minusInsgesamtAngr && alleVariablen.minusInsgesamtAngr < 100) ? '40' : 
    (100 <= alleVariablen.minusInsgesamtAngr && alleVariablen.minusInsgesamtAngr < 1000) ? '48' : 
    (1000 <= alleVariablen.minusInsgesamtAngr) ? '60' : '32') + 'px' // <-- Das + 'px' gilt jetzt für ALLE Werte!
  );

  document.documentElement.style.setProperty(
    '--span_minusRunde_right', 
    ((10 <= alleVariablen.minusInsgesamtVert && alleVariablen.minusInsgesamtVert < 100) ? '40' : 
    (100 <= alleVariablen.minusInsgesamtVert && alleVariablen.minusInsgesamtVert < 1000) ? '48' : 
    (1000 <= alleVariablen.minusInsgesamtVert) ? '60' : '32') + 'px'
  );

  //Zahl verlorene Truppen anzeigen (orangener span)
    span_minusRunde_Angr.textContent = " (-" + alleVariablen.minusLetzteRundeAngr + ")";
    span_minusRunde_Vert.textContent = " (-" + alleVariablen.minusLetzteRundeVert + ")";

  //Zahl verlorene Truppen insg. anzeigen (roter span)
  //Angr
    span_minusInsg_Angr.textContent = " (-" + alleVariablen.minusInsgesamtAngr + ")";
  //Vert
    span_minusInsg_Vert.textContent = " (-" + alleVariablen.minusInsgesamtVert + ")";
}



function würfelImSpielSortieren(){
  //die WürfelImSpiel sortieren nach oben
  //Angr
    if(alleVariablen.WürfelImSpielAngr.filter(v => v === true).length === 2){
      alleVariablen.WürfelImSpielAngr = [true, true, false];
    }
    if(alleVariablen.WürfelImSpielAngr.filter(v => v === true).length === 1){
      alleVariablen.WürfelImSpielAngr = [true, false, false];
    }

  //Vert
    if(alleVariablen.WürfelImSpielVert.filter(v => v === true).length === 2){
      alleVariablen.WürfelImSpielVert = [true, true, false];
    }
    if(alleVariablen.WürfelImSpielVert.filter(v => v === true).length === 1){
      alleVariablen.WürfelImSpielVert = [true, false, false];
    }
}





// Farben setzen
function farbenSetzen(){
  buttonsAngr.forEach((btn, index) => {
  btn.dataset.state = alleVariablen.WürfelImSpielAngr[index];

  console.log(...alleVariablen.WürfelImSpielAngr);
});

buttonsVert.forEach((btn, index) => {
  btn.dataset.state = alleVariablen.WürfelImSpielVert[index];

  console.log(...alleVariablen.WürfelImSpielVert);
});
}




//würfelErgebnisse anzeigen
function würfelErgebnisseAnzeigen(){
  buttonsVert.forEach((btn, index) => {
      btn.textContent = alleVariablen.gewürfelteZahlenVert[index]; //gewürfelte zahlen anzeigen
    });

  buttonsAngr.forEach((btn, index) => {
    btn.textContent = alleVariablen.gewürfelteZahlenAngr[index]; //gewürfelte zahlen anzeigen
  });
}
    



function wahrscheinlichkeiten(){
  //1vs1

}




// console.log(alleVariablen.gewürfelteZahlenAngr);




// localStorage.clear();


















//   //Zahlen oben vergleichen
//   if(alleVariablen.gewürfelteZahlenAngr[0] != null & alleVariablen.gewürfelteZahlenVert[0] != null){
//      if(alleVariablen.gewürfelteZahlenAngr[0] <= alleVariablen.gewürfelteZahlenVert[0]){
//       alleVariablen.minusLetzteRundeAngr++;

//     }else{
//       alleVariablen.minusLetzteRundeVert++;

//     }
//   }
    
//   //Zahlen mitte vergleichen
//   if(alleVariablen.gewürfelteZahlenAngr[1] != null & alleVariablen.gewürfelteZahlenVert[1] != null){
//       if(alleVariablen.gewürfelteZahlenAngr[1] <= alleVariablen.gewürfelteZahlenVert[1]){
//       alleVariablen.minusLetzteRundeAngr++;

//     }else{
//       alleVariablen.minusLetzteRundeVert++;

//     }
//   }
  
//   //Zahlen unten vergleichen
//   if(alleVariablen.gewürfelteZahlenAngr[2] != null & alleVariablen.gewürfelteZahlenVert[2] != null){
//      if(alleVariablen.gewürfelteZahlenAngr[2] <= alleVariablen.gewürfelteZahlenVert[2]){
//       alleVariablen.minusLetzteRundeAngr++;

//     }else{
//       alleVariablen.minusLetzteRundeVert++;

//     }
//   }

// input_Truppen_Angr.value = alleVariablen.AnzahlTruppenAngr - minusLetzteRundeAngr + " (-" + minusLetzteRundeAngr;

// input_Truppen_Vert.value = alleVariablen.AnzahlTruppenVert - minusLetzteRundeVert + " (-" + minusLetzteRundeVert;
