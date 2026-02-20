//10. Troque o texto de todos os elementos <p> da página simultaneamente.
const Paragrafos = document.querySelectorAll('p');

Paragrafos.forEach((paragrafo) => {
  paragrafo.textContent = "Texto alterado com sucesso!";
});