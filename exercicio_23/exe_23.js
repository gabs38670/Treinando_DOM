// 23. Crie um efeito de "Accordion": clique no título para mostrar/esconder o conteúdo.

const headers = document.querySelectorAll('.accordion-header ');

headers.forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    item.classList.toggle('active');
  });
});