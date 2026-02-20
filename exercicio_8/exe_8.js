// 8. Crie um contador simples: um número na tela que aumenta ao clicar em um botão "+".

const displayContador = document.getElementById('contador');
const botao = document.getElementById('incrementar');

let valorAtual = 0;
botao.addEventListener('click', () => {
  valorAtual++;
  displayContador.textContent = valorAtual;
});