const redesSociais = ['Facebook', 'Instagram', 'Twitter'];

for (let i = 0; i < redesSociais.length; i++) {
    console.log(`Eu tenho perfil na rede social: ${redesSociais[i]}`);
}

redesSociais.forEach(function(nomeDaRedeSocial, indice) {
    console.log(`#${indice} Eu tenho perfil na rede social: ${nomeDaRedeSocial}`);
})

const alunos = ['Gustavo', 'Julia', 'Paula', 'Wagner'];

const alunos2 =alunos.map(function(itemAtual) {
    return {
        nome: itemAtual,
        curso: 'Frontend'
    }
})

console.log(alunos2);

const numeros = [1, 2, 3, 4, 5];
const dobroDosNumeros = numeros.map(function(numeroAtual) {
    return numeroAtual * 2;
});

console.log(dobroDosNumeros);

const paula = alunos2.find(function(itemAtual) {
    return itemAtual.nome == 'Paula'; // true ou false
});

console.log(paula);
const paulaIndex = alunos2.findIndex(function(itemAtual) {
    return itemAtual.nome == 'Paula'; // true ou false
});
console.log(paulaIndex);

alunos2.push ({
    nome: 'Lucio',
    curso: 'Backend'
});

const todosOsAlunosSaoDeFrontend = alunos2.every(function(itemAtual) {
    return itemAtual.curso === 'Frontend'; // true ou false
});

console.log(todosOsAlunosSaoDeFrontend);

const existeAlunoDeBackend = alunos2.some(function(itemAtual) {
    return itemAtual.curso === 'Backend'; // true ou false
});

console.log(existeAlunoDeBackend);

function filtrarAlunosDeBackend(itemAtual) {
    return itemAtual.curso === 'Backend'; // true ou false
}

const filtraAlunosDeBackend2 = itemAtual => itemAtual.curso === 'Backend';
console.log(alunos2.filter(filtraAlunosDeBackend2));

const alunosDeBackend = alunos2.filter(filtrarAlunosDeBackend);

console.log(alunosDeBackend);

const nums = [10, 20, 30, 10];

const soma = nums.reduce(function(valorAcumulado, valorAtual) {
    return valorAcumulado += valorAtual;
}, 0); // valor inicial do acumulador

console.log(soma);

let somaComFor = 0;
for (let i = 0; i < nums.length; i++) {
    somaComFor += nums[i];
}
console.log(somaComFor);

const nomesDosAlunos = alunos2.reduce(function(valorAcumulado, valorAtual) {
    return valorAcumulado += `${valorAtual.nome}, `;
}, ''); // valor inicial do acumulador

console.log(nomesDosAlunos);