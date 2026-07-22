//Escreva um programa que, ao iniciar gera um número aleatório de 1 a 10 e permite que o usuário chute o número até que o valor aleatória gerado no inicio do programa seja chutado corretamente. O programa deve informar caso o chute tenha sido acima, abaixo ou igual ao valor aleatório gerado no inicio do programa//

let valorAl;
let valorChute;

valorAl = 9;
valorChute = 10;

if (valorAl < valorChute) {
    console.log(`Chute acima do valor gerado`)
} else if (valorAl >valorChute) {        
    console.log(`Chute abaixo do valor gerado`)
} else {
    console.log(`Chute certo`)
}


