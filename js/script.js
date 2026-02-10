// Notas disponíveis para circular
const notas = [50, 10, 5, 1];

// Notas organizadas de forma decrescente, pensando na possibilidade de incluir notas de outros valores
const notasCorrentes = notas.sort((a, b) => b - a);

// Valor inserido pelo usuário
let valorDeSaque = Number(prompt("Digite o valor para saque:"));

// Verificação se o valor inserido é un number, se é inteiro e se é menor ou igual a zero e se o valor foi preenchido
while (isNaN(valorDeSaque) || !Number.isInteger(valorDeSaque) || valorDeSaque <= 0 || valorDeSaque === null) {
    // Caso alguma das verificações seja verdadeira é solicitado para que o usuário informe o valor correto
    valorDeSaque = Number(prompt("Valor digitado incorreto, tente novamente:"));
}

// Mostramos no console o valor sacado
console.log(`Valor sacado GC$ ${valorDeSaque.toFixed(2)}`);

// Percorremos todas as notas através da collection forEach
notas.forEach((nota) => {

    // Guardamos a quantidade de notas que será utilizada para o saque
    qtdNotas = Math.trunc(valorDeSaque / nota);

    // Atualizamos o valor inserido pelo usuário com o resto da divisão com cada nota
    valorDeSaque = valorDeSaque % nota, nota;
    
    // Verificamos se a quantidade das notas é maior que zero
    if (qtdNotas > 0) {

        // se a condição for verdadeira mostramos no console a quantidade de notas e o valor delas.
        console.log(`GC$ ${nota.toFixed(2)} -> ${qtdNotas}`);
    }
});