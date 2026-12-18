const kd = new Kunde("Meier", "Frank", 24, "männlich");

console.log(kd);
console.log(kd.vorname);

delete kd.vorname;
// delete ist kritisch

console.log(kd);

kd.vorname = "Holger";

console.log(kd);

// empfohlene Mehtode zum "Löschen" von Eigenschaften
kd.vorname = undefined;

console.log(kd);