const prompt = require("prompt-sync")();

//1
// let num = Number(prompt("Digite um numero: "))

// function tabuada(num){
//     for(let i = 1; i <= 10; i++) {
//         console.log(num + " x " + i + " = " + (num * i));
//     }
// };

// tabuada(num);


//2
// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// function MostrarPares(lista){
//     for(let i = 0; i < lista.length; i++){
//         if (lista[i] % 2 ===0){
//             console.log(lista[i]);
//         }
//     }
// }
// MostrarPares(num);


//3
// let nomes = ["Ana", "Victor", "Valeria", "João", "vitor", "Maria"];

// for (let i = 0; i < nomes.length; i++) {
//     let nome = nomes[i];

//     if (nome[0].toUpperCase() === "V") {
//         console.log(nome);
//     }
// }


//4
// let pares = [];

// for (let i = 10; i <= 50; i++) {
//     if (i % 2 === 0) {
//         pares.push(i);
//     }
// }

// console.log(pares);


//5
// let medias = [2, 7, 3, 8, 10, 4];

// for (let i = 0; i < medias.length; i++) {
//     if (medias[i] < 5) {
//         console.log("Recuperação:", medias[i]);
//     }
// }


//6
// let notas = [5, 8, 3, 9, 7, 1, 6];

// let maior = notas[0];

// for (let i = 1; i < notas.length; i++) {
//     if (notas[i] > maior) {
//         maior = notas[i];
//     }
// }

// console.log("Maior nota:", maior);