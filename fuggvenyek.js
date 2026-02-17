export function fizessekEAfat(afasAr,ar1) {
  //Nem csak az értéket, hanem a típust is ellenőrzi a 3db "=" jel
  let fizetekAfat = false;
  if (fizetekAfat === true) {
    console.log(afasAr);
  } else {
    console.log(ar1);
  }

  if (2 === "2") {
    console.log("Igaz");
  } else {
    console.log("Hamis");
  }
}
export function afasArakFor(afa, arLista) {
  //Minden számhoz kiakarom iratni az áfás árakat
  for (let i = 0; i < arLista.length; i++) {
    console.log(arLista[i] + (arLista[i] * afa) / 100);
  }
}
export function afasArakWhile(afa, arLista, afasAr) {
  let i = 0;
  while (i < arLista.length) {
    console.log(arLista[i] + (arLista[i] * afa) / 100);
    i++;
  }
  console.log(afasAr);
}

export function termekekFor(termekekLista, szuloElem) {
    let tartalom = "<ul>";
    for (let i = 0; i < termekekLista.length; i++) {
        tartalom += "<li>"+termekekLista[i] + "</li>";
        
    }
    tartalom += "</ul>"
    console.log(tartalom)
    szuloElem.innerHTML = tartalom;
}