// 15. Crie um "Modo Noturno" que inverta as cores de fundo e texto do body.

const botao = document.getElementById('btnMudar');

botao.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  if (document.body.classList.contains('dark-mode')) {
    botao.textContent = "Mudar para Modo Claro";
  } else {
    botao.textContent = "Mudar para Modo Noturno";
  }
});