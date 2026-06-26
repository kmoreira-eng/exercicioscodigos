//Desenvolva um algoritmo que receba uma nota de 0 a 10 e exiba
//a seguinte classificação:
//Nota maior ou igual a 9: "Excelente"
//Nota entre 7 e 8.9: "Bom"
//Nota entre 6 e 6.9: "Aprovado"
//Nota menor que 6: "Reprovado"

let nota;

console.log("Digite uma nota de 0 a 10:");
nota = 0;

if (nota >=9) {
    console.log("Excelente");
} else if (nota >= 7 && nota <=8.9) {
    console.log("Bom!");
} else if (nota >= 6 && nota <=6.9){
    console.log("Aprovado!");
} else {
    console.log("Reprovado!");
}
