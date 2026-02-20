//9. Esconda um elemento (display: none) ao clicar nele mesmo.
const oculto = document.querySelector('.ocultar');

oculto.addEventListener('click', function() {
  this.style.display = 'none';
});