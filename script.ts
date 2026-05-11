// 1) I principali tipi sono string, number, boolean, null, undefined, any

// 2)

let nome: string = "Vincenzo";
let eta: number = 26;
let studio: boolean = true;

//3)
const greet = (name: string) => {
  return "Ciao" + name;
};

//4)

const sum = (a: number, b: number): number => {
  return a + b;
};

//5)

const calcolaIva = (x: number): number => {
  return x * 1.22;
};

//6)

const concatenazione = (s1: string, s2: string): number => {
  return (s1 + s2).length;
};

//7)Un Type Union è una funzionalità di TypeScript che permette
// a una variabile di accettare più di un tipo di dato.

let z: string | number;

//8)

let w: number | null | undefined;

//9)

type GiornoSettimana =
  | "Lunedì"
  | "Martedì"
  | "Mercoledì"
  | "Giovedì"
  | "Venerdì"
  | "Sabato"
  | "Domenica";

//10) Due modi per scrivere un array

//const numbers: number[] = [1, 2, 3];
//const numbers: Array<number> = [1, 2, 3];

//11) Tupla

const mioArray: [string, string, string, number, number] = [
  "uno",
  "due",
  "tre",
  4,
  5,
];

//12) Differenza tra type e interferance

// Interface: Sono "aperte". Puoi aggiungere nuove proprietà a un'interfaccia
// esistente semplicemente riscrivendola
// Type: Sono "chiusi". Una volta definito un type,
// non puoi riaprirlo per aggiungere proprietà

//13)

interface User {
  firstname: string;
  lastname: string;
  age: number;
}

//14) Obbligo ed opzionale

interface ContattiUtente {
  email: string; // Obbligatoria
  telefono?: string; // Opzionale (grazie al ?)
}

//15)

interface Studente {
  nome: string;
  voto: number;
}

//16) Grazie a extends, un oggetto avrà le proprietà ereditate + le nuove

interface Veicolo {
  marca: string;
  anno: number;
}

interface Auto extends Veicolo {
  modello: string;
}

//17)

const miaAuto: Auto = {
  marca: "Fiat",
  anno: 2002,
  modello: "Panda",
};

//18) I generics sono dei modelli che permettono di creare funzioni,
// interface o classi che lavorano con più tipi di dati

//19) E' possibile avere più tipi generici in un'interfaccia

//20)

interface ApiResponse<T> {
  status: number;
  success: boolean;
  message: string;
  data: T;
}
