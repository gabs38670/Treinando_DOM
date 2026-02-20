// 26. Mude a cor de um texto baseada no valor de um input (ex: se digitar "red", fica vermelho).

const input = document.getElementById('colorInput');
const text = document.getElementById('textTarget');

input.addEventListener('input', () => {
  const colorValue = input.value;
  text.style.color = colorValue;
});