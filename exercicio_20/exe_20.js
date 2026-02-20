// 20. Mude o estilo de um botão (cursor: pointer) apenas quando o mouse estiver sobre ele.

const botao = document.querySelector('p');

botao.addEventListener('mouseenter', () => {
    botao.style.cursor = 'pointer';
    botao.style.backgroundColor = '#e0e0e0';
    botao.style.width = '100px';
    botao.style.textAlign = 'center';
    botao.style.borderRadius = '50px';
});
botao.addEventListener('mouseleave', () => {
    botao.style.cursor = 'default';
    botao.style.backgroundColor = '';
});