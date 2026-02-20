//4. Adicione uma nova <li> a uma <ul> existente usando JavaScript.

function list(){
    let novoItem = document.createElement('li');
    novoItem.textContent = 'Novo Item Adicionado';
    document.getElementById('minhaLista').appendChild(novoItem);
}