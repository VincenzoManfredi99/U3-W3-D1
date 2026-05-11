"use strict";
// 1) I principali tipi sono string, number, boolean, null, undefined, any
// 2)
let nome = "Vincenzo";
let eta = 26;
let studio = true;
//3)
const greet = (name) => {
    return "Ciao" + name;
};
//4)
const sum = (a, b) => {
    return a + b;
};
//5)
const calcolaIva = (x) => {
    return x * 1.22;
};
//6)
const concatenazione = (s1, s2) => {
    return (s1 + s2).length;
};
//7)Un Type Union è una funzionalità di TypeScript che permette
// a una variabile di accettare più di un tipo di dato.
let z;
//8)
let w;
//10) Due modi per scrivere un array
//const numbers: number[] = [1, 2, 3];
//const numbers: Array<number> = [1, 2, 3];
//11) Tupla
const mioArray = [
    "uno",
    "due",
    "tre",
    4,
    5,
];
//17)
const miaAuto = {
    marca: "Fiat",
    anno: 2002,
    modello: "Panda",
};
