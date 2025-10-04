const listaProdutos = document.getElementById('listaProdutos');
const carrinho = document.getElementById('carrinhoItens');
const valorTotal = document.getElementById('valorTotal');
const finalizarCompra = document.getElementById('finalizarCompra');

let carrinhoItens = [];

async function carregarProdutos() {
    try {
        const response = await fetch('http://localhost:8080/padaria');
        const produtos = await response.json();

        produtos.forEach(produto => {
            const card = document.createElement('div');
            card.className = 'produto-card';
            card.innerHTML = `
        <h3>${produto.nome}</h3>
        <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
        <p>Disponível: ${produto.quantidade}</p>
        <button onclick="adicionarAoCarrinho('${produto.id}', '${produto.nome}', ${produto.preco})">Adicionar</button>
      `;
            listaProdutos.appendChild(card);
        });
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

function adicionarAoCarrinho(id, nome, preco) {
    carrinhoItens.push({ id, nome, preco });
    atualizarCarrinho();
}

function atualizarCarrinho() {
    carrinho.innerHTML = '';
    let total = 0;

    carrinhoItens.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
        carrinho.appendChild(li);
        total += item.preco;
    });

    valorTotal.textContent = total.toFixed(2);
}

finalizarCompra.addEventListener('click', async () => {
    const usuarioId = prompt('Informe o ID do usuário para finalizar a compra:');

    if (!usuarioId || carrinhoItens.length === 0) {
        alert('Preencha o ID do usuário e adicione itens ao carrinho.');
        return;
    }

    const produtosIds = carrinhoItens.map(item => item.id);

    const compra = {
        usuarioId,
        produtosIds,
        quantidade: produtosIds.length
    };

    try {
        const response = await fetch('http://localhost:8080/compras', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(compra)
        });

        if (response.ok) {
            alert('Compra realizada com sucesso!');
            carrinhoItens = [];
            atualizarCarrinho();
        } else {
            const erro = await response.json();
            alert('Erro ao finalizar compra: ' + erro.message);
        }
    } catch (error) {
        console.error('Erro ao finalizar compra:', error);
        alert('Erro de conexão com o servidor.');
    }
});

carregarProdutos();