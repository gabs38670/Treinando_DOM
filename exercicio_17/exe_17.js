// 17. Selecione todos os botões da página e adicione um evento de clique comum a eles.

const botoes = document.querySelectorAll('button');

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        alert('Você clicou em um botão!');
    });
});