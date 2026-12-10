
let tarefas = JSON.parse(
    localStorage.getItem("tarefas")
) || [];

function salvar() {
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
}

function adicionarTarefa() {
    const nome = document.getElementById("tarefa").value.trim();
    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value;

    if (nome === "") {
        alert("Digite o nome da tarefa!");
        return;
    }

    const novaTarefa = {
        id: Date.now(),
        nome: nome,
        data: data,
        horario: horario,
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvar();
    mostrarTarefas();

    document.getElementById("tarefa").value = "";
    document.getElementById("data").value = "";
    document.getElementById("horario").value = "";
}

function concluirTarefa(id) {
    tarefas = tarefas.map(tarefa => {
        if (tarefa.id === id) {
            tarefa.concluida = !tarefa.concluida;
        }

        return tarefa;
    });

    salvar();
    mostrarTarefas();
}

function excluirTarefa(id) {
    if (confirm("Deseja excluir esta tarefa?")) {
        tarefas = tarefas.filter(
            tarefa => tarefa.id !== id
        );

        salvar();
        mostrarTarefas();
    }
}

function mostrarTarefas() {
    const lista = document.getElementById("listaTarefas");
    const filtro = document.getElementById("filtro").value;

    lista.innerHTML = "";

    let filtradas = tarefas.filter(tarefa => {
        if (filtro === "pendentes") {
            return !tarefa.concluida;
        }

        if (filtro === "concluidas") {
            return tarefa.concluida;
        }

        return true;
    });

    filtradas.sort((a, b) => {
        return (a.data + a.horario)
            .localeCompare(b.data + b.horario);
    });

    if (filtradas.length === 0) {
        lista.innerHTML =
            '<li class="vazio">Nenhuma tarefa encontrada.</li>';
    }

    filtradas.forEach(tarefa => {
        const item = document.createElement("li");

        item.className = tarefa.concluida
            ? "item concluida"
            : "item";

        const informacoes = document.createElement("div");

        const nome = document.createElement("strong");
        nome.className = "nome";
        nome.textContent = tarefa.nome;

        const detalhes = document.createElement("p");

        const dataFormatada = tarefa.data
            ? tarefa.data.split("-").reverse().join("/")
            : "Sem data";

        detalhes.textContent =
            dataFormatada + " - " + (tarefa.horario || "Sem horário");

        informacoes.append(nome, detalhes);

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const concluir = document.createElement("button");
        concluir.textContent = tarefa.concluida
            ? "Desfazer"
            : "Concluir";

        concluir.onclick = () => concluirTarefa(tarefa.id);

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";

        excluir.onclick = () => excluirTarefa(tarefa.id);

        acoes.append(concluir, excluir);
        item.append(informacoes, acoes);

        lista.appendChild(item);
    });

    document.getElementById("total").textContent =
        tarefas.length;

    document.getElementById("pendentes").textContent =
        tarefas.filter(t => !t.concluida).length;

    document.getElementById("concluidas").textContent =
        tarefas.filter(t => t.concluida).length;
}

mostrarTarefas();
