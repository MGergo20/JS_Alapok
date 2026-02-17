import { fizessekEAfat } from "./fuggvenyek.js";
import { afasArakFor } from "./fuggvenyek.js";
import { afasArakWhile } from "./fuggvenyek.js";
import { termekekFor } from "./fuggvenyek.js";

let uzenetElem = document.getElementById("uzenet")
uzenetElem.innerHTML = "Szép az élet!"; // HTML DOM elem
/*Változók létrehozása: let, var, const, ezek hatókört jelentenek*/

const afa = 17;
console.log(afa);
let ar1 = 1200;
let afasAr = ar1 + (ar1 * afa) / 100;

let a = 2; // Number
let b = "3"; // String
let osszegSzoveg = a + b; //Szövegre a + összefűzés típusa: String
console.log(osszegSzoveg);

let osszegSzam = Number(a) + Number(b); // Number
console.log(osszegSzam);

let hanyados = a / b;
console.log(hanyados);

let arLista = [123, 234, 345, 567];
let termekekLista = ["Nadrág", "Póló", "Pulóver"];

fizessekEAfat(afasAr);
afasArakFor(afa, arLista);
afasArakWhile(afa, arLista, afasAr);
console.log(arLista);
termekekFor(termekekLista, uzenetElem);
