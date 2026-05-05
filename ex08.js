//crie um for que mostre a tabuada de um número,
//onde o usuário informe qual número será usado,
//o valor inicial e o valor final da tabuada
const readline = require ("readline-sync")

let numero = readline.questionInt("Digite o numero da tabuada:")
let inicio = readline.questionInt("Digite o valor inicial da tabuada:")
let fim = readline.questionInt("Digite o valor final da tabuada:")

for (let i = inicio; i <= fim; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`)
}