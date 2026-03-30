let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];


// Salvar dados 
function salvarLocal(){
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}


// listar as tarefas e aplicar a borda de acordo com a prioridade
function listarTarefas(){
    let tabelaTarefas = document.getElementById("Tarefas");
    tabelaTarefas.innerHTML = "";

    if(tarefas.length === 0){
        tabelaTarefas.innerHTML = `
        <tr>
            <td colspan="4" style="text-align:center;">
                Nenhuma tarefa cadastrada... 🍃
            </td>
        </tr>`;
        return;
    }

    tarefas.forEach((tarefa, indexForm) => {

        tabelaTarefas.innerHTML += `
        <tr>
            <td class="tituloTarefa ${tarefa.prioridade}">${tarefa.titulo}</td>
            <td>${tarefa.descricao}</td>
            <td>${tarefa.data || "Sem data"}</td>
            <td>
               <button onclick="editarTarefa(${indexForm})"><i class="fa-solid fa-pen"></i></button>
               <button onclick="concluirTarefa(${indexForm})"><i class="fa-solid fa-check"></i></button>
            </td>
        </tr>`;
    });
}

// pegar as informações da tarefa e adicionar na lista de tarefas

document.getElementById("formularioTarefas").addEventListener("submit", function(e){
    e.preventDefault();

    let titulo = document.getElementById("titulo").value;
    let descricao = document.getElementById("descricao").value;
    let index = document.getElementById("indexForm").value;
    let prioridade = document.getElementById("prioridade").value;
    let data = new Date().toLocaleDateString();

    let tarefa = {titulo, descricao, prioridade, data};

    if(index === ""){
        tarefas.push(tarefa);
    } else {
        tarefa.data = tarefas[index].data;
        tarefas[index] = tarefa;
        document.getElementById("indexForm").value = "";
    }

    salvarLocal();
    listarTarefas();
    this.reset();
});

// editar tarefas

function editarTarefa(i){

    let tarefa = tarefas[i];

    document.getElementById("titulo").value = tarefa.titulo;
    document.getElementById("descricao").value = tarefa.descricao;
    document.getElementById("prioridade").value = tarefa.prioridade;
    document.getElementById("indexForm").value = i;

}

// concluir/excluir tarefas

function concluirTarefa(i){

    tarefas.splice(i, 1);
    salvarLocal();
    listarTarefas();

}

// barra de pesquisa

function pesquisarTarefa(){
    let valor = document.getElementById("pesquisar").value.toLowerCase();
    let tabelaTarefas = document.getElementById("Tarefas");
    tabelaTarefas.innerHTML = "";

    tarefas.forEach((tarefa, indexForm) => {
        if(tarefa.titulo.toLowerCase().includes(valor)){
            tabelaTarefas.innerHTML += `
        <tr>
            <td class="tituloTarefa ${tarefa.prioridade}">${tarefa.titulo}</td>
            <td>${tarefa.descricao}</td>
            <td>
               <button onclick="editarTarefa(${indexForm})"><i class="fa-solid fa-pen"></i></button>
               <button onclick="concluirTarefa(${indexForm})"><i class="fa-solid fa-check"></i></button>
            </td>
        </tr>`;
        }
    });
}

listarTarefas();
