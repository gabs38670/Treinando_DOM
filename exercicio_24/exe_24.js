// 24. Adicione um evento de duplo clique em um elemento para mudar sua largura.

const box = document.getElementById('Box');

box.addEventListener('dblclick', function() {

  this.classList.toggle('expanded');
});