// 27. Desabilite um botão de "Enviar" até que um checkbox de "Termos de Uso" seja marcado.
const checkbox = document.getElementById('termsCheckbox');
const submitBtn = document.getElementById('submitBtn');

checkbox.addEventListener('change', function() {
  submitBtn.disabled = !this.checked;
});