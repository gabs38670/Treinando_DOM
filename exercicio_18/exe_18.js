// 18. Crie um elemento <p> dinamicamente e insira-o antes de uma div específica.

const novoParagrafo = document.createElement('p');
novoParagrafo.textContent = 'Parágrafo criado com Javascript.';

const div = document.getElementById('alvo');
const pai = div.parentNode;
pai.insertBefore(novoParagrafo, div);