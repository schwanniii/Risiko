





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

    input_allesAnzeigen();

    input_Truppen_Angr.value = alleVariablen.AnzahlTruppenAngr;
    input_Truppen_Vert.value = alleVariablen.AnzahlTruppenVert;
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
    
  gewürfelteZahlenVert : [],
  gewürfelteZahlenAngr : [],
    
  AnzahlTruppenVert : 0,
  AnzahlTruppenAngr : 0,

  minusLetzteRundeVert : 0,
  minusLetzteRundeAngr : 0,

  minusInsgesamt : [0, 0],


});



const buttonsAngr = Array.from(document.querySelectorAll(".buttons_Angr"));
const buttonsVert = Array.from(document.querySelectorAll(".buttons_Vert"));


const input_Truppen_Angr = document.getElementById("input_Truppen_Angr");
const input_Truppen_Vert = document.getElementById("input_Truppen_Vert");


const span_minusRunde = Array.from(document.querySelectorAll(".span_minusRunde"));
const span_minusInsg = Array.from(document.querySelectorAll(".span_minusInsg"));









// localStorage.setItem("", JSON.stringify());


//variablen für den notfall nochmal hier:


// var alleVariablen.gewürfelteZahlenVert = [];
// var alleVariablen.gewürfelteZahlenAngr = [];

  
// var alleVariablen.AnzahlTruppenVert = 0;
// var alleVariablen.AnzahlTruppenAngr = 0;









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



    würfelImSpielSortieren();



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





  //Zahlen oben vergleichen
  if(alleVariablen.gewürfelteZahlenAngr[0] != null & alleVariablen.gewürfelteZahlenVert[0] != null){
     if(alleVariablen.gewürfelteZahlenAngr[0] <= alleVariablen.gewürfelteZahlenVert[0]){
      alleVariablen.minusLetzteRundeAngr++;

    }else{
      alleVariablen.minusLetzteRundeVert++;

    }
  }
    
  //Zahlen mitte vergleichen
  if(alleVariablen.gewürfelteZahlenAngr[1] != null & alleVariablen.gewürfelteZahlenVert[1] != null){
      if(alleVariablen.gewürfelteZahlenAngr[1] <= alleVariablen.gewürfelteZahlenVert[1]){
      alleVariablen.minusLetzteRundeAngr++;

    }else{
      alleVariablen.minusLetzteRundeVert++;

    }
  }
  
  //Zahlen unten vergleichen
  if(alleVariablen.gewürfelteZahlenAngr[2] != null & alleVariablen.gewürfelteZahlenVert[2] != null){
     if(alleVariablen.gewürfelteZahlenAngr[2] <= alleVariablen.gewürfelteZahlenVert[2]){
      alleVariablen.minusLetzteRundeAngr++;

    }else{
      alleVariablen.minusLetzteRundeVert++;

    }
  }

    
  //Zahl verlorene Truppen insg. anzeigen (2.span)
  //Angr
  alleVariablen.minusInsgesamt[0] += alleVariablen.minusLetzteRundeAngr;

  //Vert
  alleVariablen.minusInsgesamt[1] += alleVariablen.minusLetzteRundeVert;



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
    alleVariablen.minusInsgesamt[0] = 0;

    input_allesAnzeigen();
  }
});

input_Truppen_Vert.addEventListener("input", (e) => {
  if (e.isTrusted) { // nur echte Benutzereingaben
    alleVariablen.minusLetzteRundeVert = 0;
    alleVariablen.minusInsgesamt[1]= 0;

    input_allesAnzeigen();
  }
});




function würfeln(){
    return Math.floor(Math.random() * 6) + 1;
}



function input_allesAnzeigen(){
  //Zahl verlorene Truppen anzeigen (1.span)
    span_minusRunde[0].textContent = " (-" + alleVariablen.minusLetzteRundeAngr + ")";
    span_minusRunde[1].textContent = " (-" + alleVariablen.minusLetzteRundeVert + ")";

  //Zahl verlorene Truppen insg. anzeigen (2.span)
  //Angr
    span_minusInsg[0].textContent = " (-" + alleVariablen.minusInsgesamt[0] + ")";
  //Vert
    span_minusInsg[1].textContent = " (-" + alleVariablen.minusInsgesamt[1] + ")";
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
