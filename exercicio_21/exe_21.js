// 21. Crie uma lista de tarefas (To-Do List) onde cada item pode ser marcado como "concluído" (riscado).

const input = document.getElementById('tarefa-input');
const btnAdicionar = document.getElementById('add-btn');
const lista = document.getElementById('lista-tarefas');

btnAdicionar.addEventListener('click', () => {
    const textoTarefa = input.value;

    if (textoTarefa.trim() !== "") {
        const novaTarefa = document.createElement('li');
        novaTarefa.textContent = textoTarefa;

        novaTarefa.addEventListener('click', () => {
            novaTarefa.classList.toggle('concluido');
        });
        lista.appendChild(novaTarefa);
        input.value = "";
    } else {
        alert("Por favor, digite uma tarefa!");
    }
});