// 16. Implemente um cronômetro que inicia ao carregar a página (mostrando segundos).

const visor = document.getElementById('visor');
let segundos = 0;
const cronometro = setInterval(() => {
  segundos++;
  visor.textContent = `${segundos} segundos`;
  console.log("Tempo decorrido:", segundos);
}, 1000);