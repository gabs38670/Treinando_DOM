// 25. Limpe todos os campos de um formulário com um único botão "Limpar".

const botao = document.getElementById('botaoLimparJS');
const formulario = document.getElementById('cadastro');

botao.addEventListener('click', () => {
  // O método reset() volta o formulário ao estado inicial
  formulario.reset();
  
  // Opcional: focar no primeiro campo após limpar
  document.getElementById('campo1').focus();
  
  console.log("Formulário resetado com sucesso!");
});