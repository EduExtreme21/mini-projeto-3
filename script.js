const produtos = [
    {
        nome: "Monitor Gamer",
        preco: 1500,
        categoria: "Periféricos"
    },
    {
        nome: "Teclado Mecânico",
        preco: 300,
        categoria: "Periféricos"
    },
    {
        nome: "Mouse Gamer",
        preco: 200,
        categoria: "Periféricos"
    },
    {
        nome: "Placa de Vídeo",
        preco: 2500,
        categoria: "Componentes"
    },
    {
        nome: "Processador",
        preco: 1200,
        categoria: "Componentes"
    }
]

function criarCard(produtos) {
    const produtosContainer = document.getElementById('produtosContainer');
    var cards = "";

    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];
        cards += `
             <div class="col-md-4 mb-3">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>
                        <p class="card-text">Preço: R$ ${produto.preco.toFixed(2)}</p>
                        <p class="card-text">Categoria: ${produto.categoria}</p>
                    </div>
                </div>
            </div>
        `;
    }

    produtosContainer.innerHTML = cards;
}

criarCard(produtos);

const btExportarJSON = document.getElementById('exportarJSON');

btExportarJSON.addEventListener('click', exportarJSON);

function exportarJSON() {
    const json = JSON.stringify(produtos);
    console.log(json);
}
