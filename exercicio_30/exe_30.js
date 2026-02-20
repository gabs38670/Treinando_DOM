// 30. Crie um sistema de "curtir": um botão que muda o ícone e incrementa o número de curtidas.

// 1. Selecionar os elementos
const btn = document.querySelector('#btnCurtir');
const icone = document.querySelector('#icone');
const contadorTxt = document.querySelector('#contador');

// 2. Estado inicial
let curtidas = 0;
let curtido = false;

// 3. Evento de Clique
btn.addEventListener('click', () => {
    if (!curtido) {
        // Lógica para CURTIR
        curtidas++;
        icone.textContent = '❤️'; // Muda o ícone
        btn.style.color = 'red';   // Muda a cor do texto
        btn.style.borderColor = 'red';
        curtido = true;
    } else {
        // Lógica para DESCURTIR
        curtidas--;
        icone.textContent = '🤍'; // Volta o ícone original
        btn.style.color = 'black';
        btn.style.borderColor = '#ccc';
        curtido = false;
    }

    // 4. Atualiza o número na tela
    contadorTxt.textContent = curtidas;
});