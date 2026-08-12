// 1. Seleção dos elementos do HTML
const inputDescricao = document.getElementById("descricao");
const inputValor = document.getElementById("valor");
const selectTipo = document.getElementById("tipo");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaMovimentacoes = document.getElementById("listaMovimentacoes");

const elementoSaldo = document.getElementById("saldo");
const elementoReceitas = document.getElementById("receitas");
const elementoDespesas = document.getElementById("despesas");

// 2. Busca os dados do localStorage (ou inicia uma lista vazia)
let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

// 3. Salva a lista no localStorage
function salvarNoLocalStorage() {
    localStorage.setItem("transacoes", JSON.stringify(transacoes));
}

// 4. Calcula os totais (Saldo, Receita e Despesa)
function atualizarValores() {
    const totalReceitas = transacoes
        .filter(t => t.tipo === "receita")
        .reduce((acumulador, t) => acumulador + t.valor, 0);

    const totalDespesas = transacoes
        .filter(t => t.tipo === "despesa")
        .reduce((acumulador, t) => acumulador + t.valor, 0);

    const totalSaldo = totalReceitas - totalDespesas;

    elementoSaldo.textContent = `R$ ${totalSaldo.toFixed(2)}`;
    elementoReceitas.textContent = `R$ ${totalReceitas.toFixed(2)}`;
    elementoDespesas.textContent = `R$ ${totalDespesas.toFixed(2)}`;
}

// 5. Remove uma movimentação pelo ID
function removerTransacao(id) {
    transacoes = transacoes.filter(t => t.id !== id);
    salvarNoLocalStorage();
    renderizar();
}

// 6. Desenha a lista de movimentações na tela
function renderizar() {
    listaMovimentacoes.innerHTML = "";

    transacoes.forEach(t => {
        const li = document.createElement("li");
        const sinal = t.tipo === "receita" ? "+" : "-";

        li.innerHTML = `
            ${t.descricao}: ${sinal} R$ ${t.valor.toFixed(2)}
            <button onclick="removerTransacao(${t.id})">x</button>
        `;

        listaMovimentacoes.appendChild(li);
    });

    atualizarValores();
}

// 7. Evento de clique para adicionar nova movimentação
botaoAdicionar.addEventListener("click", function () {
    const descricao = inputDescricao.value;
    const valor = Number(inputValor.value);
    const tipo = selectTipo.value;

    if (descricao === "" || valor <= 0) {
        alert("Por favor, preencha a descrição e um valor maior que zero.");
        return;
    }

    const novaTransacao = {
        id: Date.now(), // Gera um ID único baseado no tempo atual
        descricao: descricao,
        valor: valor,
        tipo: tipo
    };

    transacoes.push(novaTransacao);
    salvarNoLocalStorage();
    renderizar();

    inputDescricao.value = "";
    inputValor.value = "";
});

// Renderiza os dados ao carregar a página
renderizar();