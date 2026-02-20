// 13. Ao passar o mouse sobre uma imagem (mouseover), mude sua opacidade.
const imagem = document.querySelector('#foto1');
imagem.addEventListener('mouseover', () => {
  imagem.style.opacity = '0.5'; // 50% de transparência
  imagem.style.transition = '0.3s'; // Suaviza a mudança
});
imagem.addEventListener('mouseout', () => {
  imagem.style.opacity = '1'; // 100% de opacidade
});