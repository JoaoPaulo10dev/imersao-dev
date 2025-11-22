let cardcontainer = document.querySelector(".card-container");
let dados = [];
let campoBusca = document.getElementById("busca");

// Adiciona um "escutador" de eventos que dispara a busca a cada tecla digitada
campoBusca.addEventListener("input", () => {
    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
});

async function buscarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
    try {
        let resposta = await fetch("data.json");
        if (!resposta.ok) {
            throw new Error(`Erro ao buscar dados: ${resposta.statusText}`);
        }
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Falha ao carregar os dados:", error);
        cardcontainer.innerHTML = "<p>Não foi possível carregar os dados. Verifique o console para mais detalhes.</p>";
    }
}

function renderizarCards(dados) {
    // Limpa o container para não duplicar os cards a cada renderização
    cardcontainer.innerHTML = "";

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>Ano de criação: ${dado.ano}</p>
            <p>${dado.data_criacao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a> 
        `;
        cardcontainer.appendChild(article);
    }
}

// Inicia a aplicação buscando os dados iniciais
buscarDados();
