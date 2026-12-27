const minhaFuncao = () => console.log("Diz Olá!");
minhaFuncao();

const retornaUmCarro = () => ({
    marca: 'Ford',
    modelo: 'Ka'
});

console.log(retornaUmCarro());

const Carro = {
    velocidadeAtual: 40,
    acelerar: function() {
        console.log(this);
        this.velocidadeAtual += 10;
    },
    frear: () => {
        console.log(this);
        this.velocidadeAtual -= 10;
    }
}

Carro.acelerar();
Carro.frear();
console.log(Carro.velocidadeAtual);


