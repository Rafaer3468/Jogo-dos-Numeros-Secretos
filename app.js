let listaDeNumerosSortidos = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
exibirMensagemInicial();

function exibirTextoNaTela(tag, texto){
    let campo= document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10!');
}

function verificarChute(){
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Você acertou!');
        let PalavraTentativas = tentativas > 1 ? 'tentativas!' : 'tentativa!';
        let MensagemDeTentativas = `Você acertou com ${tentativas} ${PalavraTentativas}`;
        exibirTextoNaTela('p', `${MensagemDeTentativas} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
         if (chute < numeroSecreto) {
           exibirTextoNaTela('h1', 'Você errou!');
           exibirTextoNaTela('p', 'O número secreto é maior!');
       } else {
           exibirTextoNaTela('h1', 'Você errou!');
           exibirTextoNaTela('p', 'O número secreto é menor!');
       }
       tentativas++;
       limparCampo();
    }
} 

function gerarNumeroAleatorio(){
    let numerosEscolhidos = parseInt(Math.random() * numeroLimite + 1);
    let QuantidadeDeElementos = listaDeNumerosSortidos.length;

    if (QuantidadeDeElementos == numeroLimite) {
        listaDeNumerosSortidos = [];
    }

    if (listaDeNumerosSortidos.includes(numerosEscolhidos)) {
        return gerarNumeroAleatorio();
    }else{
        listaDeNumerosSortidos.push(numerosEscolhidos);
        console.log(listaDeNumerosSortidos);
        return numerosEscolhidos;
    }
}

function limparCampo(){
   chute = document.querySelector('input');
   chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
  exibirMensagemInicial();
  document.getElementById('reiniciar').setAttribute('disabled', 'true');
}