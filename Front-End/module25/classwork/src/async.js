function funcaoMuitoPesada() {
    let execucoes = 0;
    for (let i = 0; i < 1000000000; i++) {
        execucoes++;
    }
    return execucoes;
}

const funcaoMuitoPesadaPromise = new Promise((resolve, reject) => {
    try {
        let execucoes = 0;
        for (let i = 0; i < 1000000000; i++) {
            execucoess++;
        }
        resolve(execucoes);
    } catch (e) {
        reject("Deu erro na execução da função muito pesada");
    }
    
});

async function execucaoPrincipal() {   
    console.log('Início da execução da função muito pesada');

    promiseComParametros('ana@gmail.com', '123456').then(resulado => console.log(resulado)).catch(erro => console.log(erro));
    // funcaoMuitoPesada();
    // faz com que o código seja executado de forma paralela, ou seja, não bloqueia a execução do restante do código
    // await funcaoMuitoPesadaPromise.then(resulado => console.log(resulado)).catch(erro => console.log(erro));
    // se usar dessa forma abaixo, é necessário usar o try/catch para tratar o erro, caso contrário, o erro será lançado e o código será interrompido
    try {
        const resultado = await funcaoMuitoPesadaPromise;
        console.log(resultado);
    } catch (erro) {
        console.log(erro);
    }
    console.log('Fim da execução da função muito pesada');
}

const promiseComParametros = (login, senha) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Logado com o usuário: ${login}`);
        }, 3000);
    })
}

execucaoPrincipal();