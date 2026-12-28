function somar() {
    let soma = 0;

    for (let i = 0; i < arguments.length; i++) {// o arguments é iterável, mas não é um array, então não podemos usar o forEach
        soma += arguments[i];
    }

    return soma;
}

console.log('Arguments:',somar(10,20, 30));

// rest

function somarComRest(...numeros) {
    const soma = numeros.reduce(function(total, numeroAtual) {
        return total += numeroAtual;
    }, 0);
    return soma;
}

console.log('Rest:',somarComRest(10,20, 30));

// spread

const numeros = [1, 2, 3, 4];
console.log(...numeros); // 1, 2, 3, 4

const timesDeFutebolDeSp = ['santos', 'palmeiras', 'são paulo', 'corinthians'];
const timesDeFutebolDoRj = ['flamengo', 'vasco', 'fluminense', 'botafogo'];

const timesDeFutebolConcat = timesDeFutebolDeSp.concat(timesDeFutebolDoRj);

// timesDeFutebolDeSp.concat(timesDeFutebolDoRj)
console.log('Concat:',timesDeFutebolConcat);

const timesDeFutebolSpread = [...timesDeFutebolDeSp, ...timesDeFutebolDoRj];
console.log('Spread:',timesDeFutebolSpread);

const carroDaJulia = {
    modelo: 'gol',
    marca: 'vw',
    motor: 1.6
}

const carroDaAna = {
    ...carroDaJulia,
    motor: 1.8
}

console.log('Carro da Julia:',carroDaJulia);
console.log('Carro da Ana:',carroDaAna);


// desestruturação
const motorDoCarroDaAna = carroDaAna.motor;
const {motor: motorDaAna} = carroDaAna;
const {motor: motorDaJulia} = carroDaJulia;

console.log('Motor do carro da Ana:',motorDaAna);
console.log('Motor do carro da Julia:',motorDaJulia);

const [item1, item2, item3, ...outrosTimes] = timesDeFutebolSpread;
console.log(item1);
console.log(item2);
console.log(item3);
console.log(...outrosTimes);