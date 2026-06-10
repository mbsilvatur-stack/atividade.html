console.log("test")
// arrey de strings 
let frutas = [
    "maçã",
    "banana",
    "morango",
    "abacaxi"
];

/*console.log(frutas);
let total = frutas.length;
console.log(total);
console.log(frutas[frutas.length - 1]);
console.log(frutas[frutas.length - 2]);
console.log(frutas[frutas.length - 3]);
console.log(frutas[frutas.length - 4]);

frutas.push("pera");
console.log(frutas);
total = frutas.length;
console.log(total);

let ultima = frutas.pop();
console.log(frutas);
total = frutas.length;
console.log(total);*/

//let produtos = ("maçã", "banana", "morango", "abacaxi");
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}




let produtos = [
    ["pão", 5.00],
    ["leite", 4.50],
    ["café", 15.00]
];

let nome = produtos[0][0]; //"pão"
let preço = produtos[0][1]; //5.00
console.log(produtos);

console.log(produtos[1][0]);