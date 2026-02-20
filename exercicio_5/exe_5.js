// 5. Remova o último item de uma lista ao clicar em um botão "Excluir".
function fruit_remove(){
   let list = document.getElementById("fruit_list");
   if (list.lastElementChild) {
        list.removeChild(list.lastElementChild);
    }
}