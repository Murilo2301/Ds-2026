
const botaoMenu = document.querySelector('.botao-menu');
const menu = document.querySelector('.menu');

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', () => {
    const menuEstaAberto = menu.classList.toggle('aberto');
    botaoMenu.setAttribute('aria-expanded', menuEstaAberto);
  });
}


const curiosidades = [
  'O GPS também pode ajudar a orientar máquinas no campo.',
  'Um sensor pode medir a umidade do solo.',
  'Drones ajudam a observar plantações e pastagens de cima.',
  'A ordenhadeira ajuda na retirada do leite, mas a higiene continua necessária.'
];

const botaoCuriosidade = document.querySelector('#botao-curiosidade');
const textoCuriosidade = document.querySelector('#texto-curiosidade');
let numeroCuriosidade = 0;

if (botaoCuriosidade && textoCuriosidade) {
  botaoCuriosidade.addEventListener('click', () => {
    numeroCuriosidade = (numeroCuriosidade + 1) % curiosidades.length;
    textoCuriosidade.textContent = curiosidades[numeroCuriosidade];
  });
}


const formularioContato = document.querySelector('#form-contato');
const mensagemEnviada = document.querySelector('#mensagem-enviada');

if (formularioContato && mensagemEnviada) {
  formularioContato.addEventListener('submit'), (event) => 
    event.preventDefault();
}