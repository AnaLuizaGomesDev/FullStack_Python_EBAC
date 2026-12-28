let meuMap = new Map();
meuMap.set('nome', 'Ana');
meuMap.set('stack', 'html, css, js');

console.log(meuMap);
const nome = meuMap.get('nome');
console.log(nome);

console.log(meuMap.size); // 1

console.log(meuMap.has('nome')); // true
console.log(meuMap.has('Sobrenome')); // false

// Limpando o Map
// meuMap.clear();
console.log(meuMap.size); // 0

// Iterando sobre as chaves e valores do Map
for (chave of meuMap.keys()) {
    console.log("Chave: " + chave);
}

for (valor of meuMap.values()) {
    console.log("Valor: " + valor);
}

for (let [chave, valor] of meuMap.entries()) {
    console.log(`${chave}: ${valor}`);
}

meuMap.delete('stack');
console.log(meuMap); 

const cpfs = new Set();

cpfs.add('123.456.789-00');
cpfs.add('123.456.781-00');
cpfs.add('987.654.321-00');

console.log(cpfs);

// é possível iterar sobre as chaves e valores do Set, mas como o Set não possui chave, os métodos keys() e values() retornam o mesmo resultado.
console.log(cpfs.keys());
console.log(cpfs.values());

cpfs.forEach((valor) => {
    console.log(valor);
});

const array = ['Gian Souza', 'João Silva', 'Maria Oliveira', 'Gian Souza', 'João Silva', 'Ana Costa'];
const arrayComoSet = new Set([...array]);
const arraySemDuplicatas = [...arrayComoSet];
console.log(arraySemDuplicatas);
console.log(arrayComoSet);