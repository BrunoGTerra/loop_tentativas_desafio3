/* Desafio 3 - Crie um programa de contagem regressiva. Peça um número e conte 
deste número até 0, usando um loop while no console do navegador. */

let contador = prompt ( " Deseja que eu conte a partir de qual número? " ); /* Cria
uma variável "contador" atribuindo-a, por uma pergunta ao usuário, um valor oferedido
por esse. */

while ( contador >= 0 ) { /* Cria um "loop while" para iniciar uma contagem a partir
    do valor oferecido na variável "contador" */

    console.log ( contador ); /* Imprime uma mensagem no console do ambiente de 
    desenvolvimento aquilo que é atribuído à variável "console". */

    contador--; /* Equivale a "contador = contador - 1". */
}
