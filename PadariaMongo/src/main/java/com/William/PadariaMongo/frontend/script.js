document.addEventListener("DOMContentLoaded", () => {
    // ================================
    // 🔐 CADASTRO DE CLIENTE
    // ================================
    const formCadastro = document.getElementById("formCadastro");

    if (formCadastro) {
        formCadastro.addEventListener("submit", (event) => {
            event.preventDefault();

            const nome = getInputValue("nome");
            const cpf = getInputValue("cpf");
            const email = getInputValue("email");

            if (!nome || !cpf || !email) {
                alert("⚠️ Por favor, preencha todos os campos corretamente.");
                return;
            }

            const usuario = {
                id: Date.now(),
                nome,
                cpf,
                email
            };

            localStorage.setItem("usuarioAtual", JSON.stringify(usuario));
            alert(`✅ Cadastro realizado com sucesso!\nBem-vindo(a), ${usuario.nome}!`);
            formCadastro.reset();
        });
    }

    // ================================
    // 🛒 PRODUTOS E CARRINHO
    // ================================
    const listaProdutos = document.getElementById("listaProdutos");
    const carrinhoItens = document.getElementById("carrinhoItens");
    const valorTotalSpan = document.getElementById("valorTotal");
    const botaoFinalizar = document.getElementById("finalizarCompra");

    let valorTotal = 0;

    const produtos = [
        { id: 1, nome: "Pão Francês", preco: 0.80 },
        { id: 2, nome: "Bolo de Cenoura", preco: 12.00 },
        { id: 3, nome: "Café Expresso", preco: 5.00 },
        { id: 4, nome: "Croissant", preco: 7.50 },
        { id: 5, nome: "Sonho de Creme", preco: 6.00 }
    ];

    if (listaProdutos && carrinhoItens && valorTotalSpan && botaoFinalizar) {
        renderizarProdutos(produtos);

        botaoFinalizar.addEventListener("click", () => {
            const usuario = JSON.parse(localStorage.getItem("usuarioAtual"));

            if (!usuario || !usuario.nome || !usuario.id) {
                alert("⚠️ Você precisa estar cadastrado para finalizar a compra.");
                window.location.href = "#cadastro";
                return;
            }

            if (valorTotal === 0) {
                alert("🛒 Seu carrinho está vazio!");
                return;
            }

            const compra = {
                usuario_id: usuario.id,
                nome: usuario.nome,
                data: new Date().toLocaleString("pt-BR"),
                total: valorTotal.toFixed(2)
            };

            alert(`✅ Compra realizada com sucesso!\n\nCliente: ${compra.nome}\nData: ${compra.data}\nTotal: R$ ${compra.total}`);

            carrinhoItens.innerHTML = "";
            valorTotal = 0;
            atualizarTotal();
        });
    }

    // ================================
    // 🔧 FUNÇÕES AUXILIARES
    // ================================
    function getInputValue(id) {
        const input = document.getElementById(id);
        return input ? input.value.trim() : "";
    }

    function renderizarProdutos(produtos) {
        listaProdutos.innerHTML = ""; // limpa antes de renderizar

        produtos.forEach(produto => {
            const card = document.createElement("div");
            card.classList.add("produto-card");

            card.innerHTML = `
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco.toFixed(2)}</p>
      `;

            const botaoAdicionar = document.createElement("button");
            botaoAdicionar.textContent = "Adicionar 🛒";
            botaoAdicionar.addEventListener("click", () => adicionarAoCarrinho(produto));

            card.appendChild(botaoAdicionar);
            listaProdutos.appendChild(card);
        });
    }

    function adicionarAoCarrinho(produto) {
        const item = document.createElement("li");
        item.textContent = `${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
        carrinhoItens.appendChild(item);

        valorTotal += produto.preco;
        atualizarTotal();
    }

    function atualizarTotal() {
        valorTotalSpan.textContent = valorTotal.toFixed(2);
    }
    function renderizarProdutos(produtos) {
        const imagens = {
            "Pão Francês": "https://images.unsplash.com/photo-1608198093002-ad4e005484a9?auto=format&fit=crop&w=100&q=80",
            "Bolo de Cenoura": "https://images.unsplash.com/photo-1605478571968-3e4e5c7e3a3f?auto=format&fit=crop&w=100&q=80",
            "Café Expresso": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=100&q=80",
            "Croissant": "https://images.unsplash.com/photo-1606312619349-3e4e5c7e3a3f?auto=format&fit=crop&w=100&q=80",
            "Sonho de Creme": "https://images.unsplash.com/photo-1589308078055-4c7b3c3c3c3c?auto=format&fit=crop&w=100&q=80"
        };

        listaProdutos.innerHTML = ""; // limpa antes de renderizar

        produtos.forEach(produto => {
            const card = document.createElement("div");
            card.classList.add("produto-card");

            const imgSrc = imagens[produto.nome] || "https://via.placeholder.com/100?text=Padaria";

            card.innerHTML = `
            <img src="${imgSrc}" alt="${produto.nome}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;">
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco.toFixed(2)}</p>
        `;

            const botaoAdicionar = document.createElement("button");
            botaoAdicionar.textContent = "Adicionar 🛒";
            botaoAdicionar.addEventListener("click", () => adicionarAoCarrinho(produto));

            card.appendChild(botaoAdicionar);
            listaProdutos.appendChild(card);
        });
    }

});
