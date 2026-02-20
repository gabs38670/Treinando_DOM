// 19. Capture o valor de um select (dropdown) e exiba-o em um parágrafo abaixo.

const seletor = document.getElementById('meu-seletor');
const paragrafo = document.getElementById('resultado');

seletor.addEventListener('change', () => {
    const valorSelecionado = seletor.value;
    
    if (valorSelecionado) {
        paragrafo.textContent = `Opção selecionada: ${valorSelecionado}`;
    } else {
        paragrafo.textContent = 'Aguardando seleção...';
    }
});