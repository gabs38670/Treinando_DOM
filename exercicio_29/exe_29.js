// 29. Ao clicar em um botão, mude o conteúdo de uma div para uma tabela de 2x2 criada via DOM.

// 1. Selecionar os elementos
  const botao = document.querySelector('#btnCriar');
  const container = document.querySelector('#meuConteudo');

  // 2. Adicionar o "escutador" de eventos
  botao.addEventListener('click', () => {
    
    // 3. Criar a tabela e estilizar
    const tabela = document.createElement('table');
    tabela.style.borderCollapse = 'collapse';
    tabela.style.fontFamily = 'sans-serif';

    // 4. Loop para criar as 10 linhas da tabuada
    for (let i = 1; i <= 10; i++) {
      const linha = document.createElement('tr');

      // Criar a célula da operação (ex: 2 x 5)
      const celulaOperacao = document.createElement('td');
      celulaOperacao.textContent = `2 × ${i}`;
      
      // Criar a célula do resultado (ex: 10)
      const celulaResultado = document.createElement('td');
      celulaResultado.textContent = 2 * i;

      // Estilização das células
      [celulaOperacao, celulaResultado].forEach(td => {
        td.style.border = '1px solid #444';
        td.style.padding = '10px 20px';
        td.style.textAlign = 'center';
        linha.appendChild(td);
      });

      // Destaque visual no resultado
      celulaResultado.style.backgroundColor = '#f9f9f9';
      celulaResultado.style.fontWeight = 'bold';

      tabela.appendChild(linha);
    }

    // 5. Inserir no DOM (Limpando o que havia antes)
    container.innerHTML = '<h3>Resultado:</h3>'; 
    container.appendChild(tabela);
  });