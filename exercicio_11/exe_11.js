// 11. Crie um botão que, ao ser clicado, gera um número aleatório e o exibe na tela.
const botao = document.getElementById('btnNum');
  const res = document.getElementById('resultado');

  botao.addEventListener('click', () => {
    const numeroAleatorio = Math.floor(Math.random() * 1000) + 1;
    res.textContent = numeroAleatorio;
  });