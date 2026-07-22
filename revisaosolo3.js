const idades = [15, 46, 75, 34, 23];
let soma = 0;

console.log(`Os dados são: ${idades.join(', ')}`);  

for (let idade of idades) {
    soma += idade;
}

console.log(`A soma é ${soma}`);