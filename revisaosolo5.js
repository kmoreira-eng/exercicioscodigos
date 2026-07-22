//Escreva um programa que, ao iniciar gera um número aleatório de 1 a 10 e permite que o usuário chute o número até que o valor aleatória gerado no inicio do programa seja chutado corretamente. O programa deve informar caso o chute tenha sido acima, abaixo ou igual ao valor aleatório gerado no inicio do programa//

let valorAl = Math.floor(Math.random() * 10) + 1;
let chute;
let acertou;
acertou = false;
chute = 3;
while (acertou === false) {
    if(chute > valorAl) {
        console.log(`Chute maior que valor gerado`)
    }
    if (chute < valorAl) {
            console.log(`Chute menor que valor gerado`)
        }
    if (chute === valorAl) {
        console.log(`Acertou`)
        acertou = true;
    }
}