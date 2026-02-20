// 7. Verifique se uma div possui uma classe específica e, se não, adicione-a.
const minhaDiv = document.querySelector('div');

if (!minhaDiv.classList.contains('especifica')) {
  console.log('A classe não existe, adicionando...');
  minhaDiv.classList.add('especifica');
} else {
  console.log('A div já possui a classe.');
} 