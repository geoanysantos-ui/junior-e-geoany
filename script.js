
let disciplinas = JSON.parse(
    localStorage.getItem("minhasNotas")
) || [];

// Recuperar nome salvo
document.getElementById("nomeAluno").value =
    localStorage.getItem("nomeEstudante") || "";

// Salvar nome
document.getElementById("salvarNome").addEventListener("click", function() {
    const nome = document.getElementById("nomeAluno").value.trim();

    if (!nome) {
        alert("Digite seu nome!");
        return;
    }

    localStorage.setItem("nomeEstudante", nome);
    alert("Nome salvo com sucesso!");
});

// Salvar disciplinas
function salvarDados() {
    localStorage.setItem(
        "minhasNotas",
        JSON.stringify(disciplinas)
    );
}

// Cadastrar ou editar
document.getElementById("formNotas").addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("idEdicao").value;
    const nome = document.getElementById("disciplina").value.trim();

    const notas = [
        document.getElementById("nota1").value,
        document.getElementById("nota2").value,
        document.getElementById("nota3").value,
        document.getElementById("nota4").value
    ];

    if (!nome || notas.some(n => n.trim() === "")) {
        alert("Preencha todos os campos!");
        return;
    }

    const valores = notas.map(Number);

    if (valores.some(n => !Number.isFinite(n) || n < 0 || n > 10)) {
        alert("As notas devem estar entre 0 e 10!");
        return;
    }

    // Evitar disciplinas duplicadas
    const duplicada = disciplinas.some(d =>
        d.nome.toLowerCase() === nome.toLowerCase() &&
        d.id !== Number(id)
    );

    if (duplicada) {
        alert("Esta disciplina já está cadastrada!");
        return;
    }

    const media = valores.reduce((soma, n) => soma + n, 0) / 4;

    const registro = {
        id: id ? Number(id) : Date.now(),
        nome: nome,
        notas: valores,
        media: media,
        situacao: media >= 7 ? "Aprovado" : "Recuperação"
    };

    if (id) {
        const indice = disciplinas.findIndex(d => d.id === Number(id));

        if (indice !== -1) {
            disciplinas[indice] = registro;
        }

        alert("Notas atualizadas com sucesso!");
    } else {
        disciplinas.push(registro);
        alert("Notas cadastradas com sucesso!");
    }

    salvarDados();
    limparFormulario();
    listarDisciplinas();
});

// Limpar formulário
function limparFormulario() {
    document.getElementById("formNotas").reset();
    document.getElementById("idEdicao").value = "";

    document.getElementById("btnSalvar").textContent =
        "Adicionar notas";

    document.getElementById("tituloFormulario").textContent =
        "Adicionar disciplina";

    document.getElementById("cancelar").hidden = true;
}

// Listar disciplinas
function listarDisciplinas() {
    const lista = document.getElementById("listaNotas");
    const termo = document.getElementById("pesquisa").value.toLowerCase();

    lista.innerHTML = "";

    const resultado = disciplinas.filter(d =>
        d.nome.toLowerCase().includes(termo)
    );

    resultado.forEach(d => {
        const linha = document.createElement("tr");

        const valores = [
            d.nome,
            ...d.notas.map(n => n.toFixed(1)),
            d.media.toFixed(2),
            d.situacao
        ];

        valores.forEach((valor, indice) => {
            const celula = document.createElement("td");
            celula.textContent = valor;

            if (indice === 6) {
                celula.className = d.media >= 7
                    ? "aprovado"
                    : "recuperacao";
            }

            linha.appendChild(celula);
        });

        // Botão editar
        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "editar";
        editar.onclick = () => editarDisciplina(d.id);

        // Botão excluir
        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";
        excluir.onclick = () => excluirDisciplina(d.id);

        acoes.append(editar, excluir);
        linha.appendChild(acoes);

        lista.appendChild(linha);
    });

    document.getElementById("vazio").hidden =
        resultado.length > 0;

    atualizarResumo();
}

// Editar disciplina
function editarDisciplina(id) {
    const d = disciplinas.find(item => item.id === id);

    if (!d) return;

    document.getElementById("idEdicao").value = d.id;
    document.getElementById("disciplina").value = d.nome;

    d.notas.forEach((nota, i) => {
        document.getElementById("nota" + (i + 1)).value = nota;
    });

    document.getElementById("btnSalvar").textContent =
        "Salvar alterações";

    document.getElementById("tituloFormulario").textContent =
        "Editar disciplina";

    document.getElementById("cancelar").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Excluir disciplina
function excluirDisciplina(id) {
    if (!confirm("Deseja excluir esta disciplina?")) return;

    disciplinas = disciplinas.filter(d => d.id !== id);

    salvarDados();
    listarDisciplinas();

    if (Number(document.getElementById("idEdicao").value) === id) {
        limparFormulario();
    }
}

// Atualizar resumo
function atualizarResumo() {
    document.getElementById("total").textContent =
        disciplinas.length;

    document.getElementById("aprovadas").textContent =
        disciplinas.filter(d => d.media >= 7).length;

    document.getElementById("recuperacao").textContent =
        disciplinas.filter(d => d.media < 7).length;
}

// Pesquisa
document.getElementById("pesquisa").addEventListener(
    "input",
    listarDisciplinas
);

// Cancelar edição
document.getElementById("cancelar").addEventListener(
    "click",
    limparFormulario
);

// Inicializar sistema
listarDisciplinas();
