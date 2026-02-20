// 12. Valide um formulário: se o campo nome estiver vazio, mude a borda para vermelho.
const formulario = document.getElementById('meuFormulario');
const campoNome = document.getElementById('campoNome');

formulario.addEventListener('submit', (event) => {
  event.preventDefault();

  if (campoNome.value.trim() === "") {
    campoNome.classList.add('erro-borda');
    alert("Por favor, preencha o campo nome.");
  } else {
    campoNome.classList.remove('erro-borda');
    console.log("Formulário enviado com sucesso!");
  }
});