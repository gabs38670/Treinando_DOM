// 14. Detecte qual tecla foi pressionada pelo usuário e exiba o código da tecla no console.

document.addEventListener('keydown', (event) => {
  console.log("Tecla: " + event.key);
  console.log("Código: " + event.code);
  
});