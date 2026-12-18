"use strict";

const datum = {
    jetzt: new Date(),
};

console.log(datum, typeof datum); // object
console.log(datum.jetzt, typeof datum.jetzt); // date-object
console.log("Eigenschaft 'jetzt': " + datum.jetzt, typeof datum.jetzt); // date-object formatiert

// ----- Objekt speichern

const datumString = JSON.stringify(datum) // legt einen JSON-String mit den Objekteigenschaften an

console.log(datumString, typeof datumString);


// ----- Objekt wieder einlesen

const jetztRepo = JSON.parse(datumString); // parst aus den JSON-String ein Objekt

console.log(jetztRepo, typeof jetztRepo); // object
console.log(jetztRepo.jetzt, typeof jetztRepo.jetzt); // string
console.log("Eigenschaft 'jetzt': " + jetztRepo.jetzt, typeof jetztRepo.jetzt); // string