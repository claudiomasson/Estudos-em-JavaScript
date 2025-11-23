let cardContainer = document.querySelector(".cards-container");
let campoBusca = document.querySelector("#caixa-busca");
let dados = [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Falha ao buscar dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca) ||
        dado.tags.some(tags => tags.toLowerCase().includes(termoBusca)) // Busca também nas tags
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    if (!cardContainer) return; // Proteção caso o seletor falhe
    cardContainer.innerHTML = ""; // Limpa os cards existentes

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome} (${dado.data_criacao})</h2>
            <img src="${dado.imagem}" alt="${dado.nome}">
            <p>${dado.descricao}</p>
            <div class="tags">${dado.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
            <a href="${dado.link}" target="_blank">Link Oficial</a>
        `;

        // Adiciona evento de clique no card para abrir o link em nova aba
        article.addEventListener('click', (event) => {
            // Evita abrir a janela de detalhes se o clique for no link "Link Oficial"
            if (event.target.tagName.toLowerCase() === 'a') {
                return;
            }

            // Abre uma nova janela em branco
            const novaJanela = window.open('', '_blank');

            // Cria o conteúdo HTML para a nova janela
            const conteudoHtml = `
                <!DOCTYPE html>
                <html lang="pt-BR">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Detalhes: ${dado.nome}</title>
                    <link rel="stylesheet" href="style.css">
                    <style>
                        /* Estilos específicos para a janela de detalhes para melhor visualização */
                        body { padding: 2rem; background: #F4F7FC; }
                        main { max-width: 800px; margin: auto; background: #fff; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
                        img { max-width: 100%; height: auto; border-radius: 8px; margin-bottom: 1rem; }
                    </style>
                </head>
                <body>
                    <main>
                        <h2>${dado.nome} (${dado.data_criacao})</h2>
                        <img src="${dado.imagem}" alt="Imagem de ${dado.nome}">
                        <p>${dado.descricao}</p>
                        <div class="tags">${dado.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
                        <a href="${dado.link}" target="_blank">Visitar Link Oficial</a>
                    </main>
                </body>
                </html>
            `;

            // Escreve o conteúdo na nova janela e a finaliza
            novaJanela.document.write(conteudoHtml);
            novaJanela.document.close();
        });

        cardContainer.appendChild(article);
    }
}