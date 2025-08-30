// O array de produtos é o "banco de dados" da sua loja.
const produtos = [
    {
        id: 1,
        nome: "Tênis Casual Branco",
        preco: 199.90,
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 2,
        nome: "Bota de Couro Preta",
        preco: 299.50,
        imagem: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d25?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 3,
        nome: "Sapatilha de Verniz",
        preco: 85.00,
        imagem: "https://images.unsplash.com/photo-1560769629-9f273bb0c5ff?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 4,
        nome: "Chuteira de Campo",
        preco: 250.00,
        imagem: "https://images.unsplash.com/photo-1629798721473-05990264b18c?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 5,
        nome: "Sandália de Verão",
        preco: 75.90,
        imagem: "https://images.unsplash.com/photo-1591011884639-65d8364a6d0c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

// Funções de utilidade para a busca
function normalizarString(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Inicialização do carrinho
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function atualizarContadorCarrinho() {
    const contador = document.getElementById('contador-carrinho');
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    if (contador) {
        contador.textContent = totalItens;
    }
}

function exibirProdutos(listaDeProdutos = produtos) {
    const containerProdutos = document.getElementById('lista-produtos');
    if (!containerProdutos) return;

    containerProdutos.innerHTML = '';
    
    if (listaDeProdutos.length === 0) {
        containerProdutos.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    listaDeProdutos.forEach(produto => {
        const divProduto = document.createElement('div');
        divProduto.classList.add('produto-card');
        divProduto.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
            <button class="btn-adicionar" onclick="adicionarAoCarrinho(${produto.id})">Adicionar</button>
        `;
        containerProdutos.appendChild(divProduto);
    });
}

function filtrarProdutos() {
    const termo = normalizarString(document.getElementById('campo-pesquisa').value).toLowerCase();
    const produtosFiltrados = produtos.filter(produto => 
        normalizarString(produto.nome).toLowerCase().includes(termo)
    );
    exibirProdutos(produtosFiltrados);
}

function adicionarAoCarrinho(produtoId) {
    const produto = produtos.find(p => p.id === produtoId);
    if (produto) {
        const produtoExistente = carrinho.find(item => item.id === produtoId);
        if (produtoExistente) {
            produtoExistente.quantidade++;
        } else {
            carrinho.push({ ...produto, quantidade: 1 });
        }
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        atualizarContadorCarrinho();

        const modalAdicionado = document.getElementById('modal-adicionado');
        const nomeProdutoModal = document.getElementById('nome-produto-modal');
        if (modalAdicionado && nomeProdutoModal) {
            nomeProdutoModal.textContent = produto.nome;
            modalAdicionado.showModal();
        } else {
            alert(`${produto.nome} adicionado ao carrinho!`);
        }
    }
}

function continuarComprando() {
    const modalAdicionado = document.getElementById('modal-adicionado');
    if (modalAdicionado) {
        modalAdicionado.close();
    }
}


// --- Lógica do Carrinho (Página carrinho.html) ---
function exibirItensDoCarrinho() {
    const carrinhoContainer = document.getElementById('itens-carrinho');
    const totalCarrinhoSpan = document.getElementById('total-carrinho');
    const resumoCompraDiv = document.getElementById('resumo-compra');
    const carrinhoVazioMsg = document.getElementById('carrinho-vazio-msg');

    if (carrinho.length === 0) {
        carrinhoVazioMsg.style.display = 'block';
        resumoCompraDiv.style.display = 'none';
        return;
    }

    carrinhoVazioMsg.style.display = 'none';
    resumoCompraDiv.style.display = 'flex';
    carrinhoContainer.innerHTML = '';

    let total = 0;
    carrinho.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('carrinho-item');
        itemElement.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}" class="item-imagem">
            <div class="item-info">
                <p class="item-nome">${item.nome}</p>
                <p class="item-preco">R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
                <div class="item-quantidade-controle">
                    <button class="btn-quantidade" data-id="${item.id}" data-action="decrease">-</button>
                    <span>${item.quantidade}</span>
                    <button class="btn-quantidade" data-id="${item.id}" data-action="increase">+</button>
                </div>
            </div>
            <button class="btn-remover" data-id="${item.id}">Remover</button>
        `;
        carrinhoContainer.appendChild(itemElement);
        total += item.preco * item.quantidade;
    });

    totalCarrinhoSpan.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function gerenciarQuantidade(id, action) {
    const item = carrinho.find(p => p.id === id);
    if (!item) return;

    if (action === 'increase') {
        item.quantidade++;
    } else if (action === 'decrease') {
        item.quantidade--;
    }

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(p => p.id !== id);
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    exibirItensDoCarrinho();
    atualizarContadorCarrinho();
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    exibirItensDoCarrinho();
    atualizarContadorCarrinho();
}

function limparCarrinho() {
    if (confirm("Tem certeza que deseja limpar o carrinho?")) {
        carrinho = [];
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        exibirItensDoCarrinho();
        atualizarContadorCarrinho();
    }
}

function gerarPDF(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const endereco = document.getElementById('endereco').value;
    const contato = document.getElementById('contato').value;
    const total = document.getElementById('total-carrinho').textContent;
    const formaPagamento = document.querySelector('input[name="pagamento"]:checked').value;
    let dadosPagamento;

    if (formaPagamento === 'pix') {
        dadosPagamento = `Chave Pix (Telefone): 43 99999-9999`;
    } else {
        dadosPagamento = `Banco: Banco do Exemplo\nAgência: 1234\nConta Corrente: 56789-0`;
    }
    
    // Cria a lista de itens do carrinho como uma string HTML
    const listaItensHTML = carrinho.map(item => `
        <li style="margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
            ${item.nome} (x${item.quantidade}) - R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
        </li>
    `).join('');

    const conteudo = document.createElement('div');
    conteudo.style.padding = '20px';
    conteudo.style.fontFamily = 'Arial, sans-serif';

    conteudo.innerHTML = `
        <h1 style="text-align: center; color: #007BFF;">Resumo do Pedido</h1>

        <div style="margin-bottom: 20px; border: 1px solid #ccc; padding: 15px; border-radius: 8px;">
            <h3 style="color: #333;">Dados do Cliente</h3>
            <p><strong>Nome Completo:</strong> ${nome}</p>
            <p><strong>Endereço:</strong> ${endereco}</p>
            <p><strong>Contato:</strong> ${contato}</p>
        </div>

        <div style="margin-bottom: 20px; border: 1px solid #ccc; padding: 15px; border-radius: 8px;">
            <h3 style="color: #333;">Itens do Pedido</h3>
            <ul style="list-style: none; padding: 0;">
                ${listaItensHTML}
            </ul>
            <hr style="border: none; border-top: 1px solid #ccc;">
            <p style="font-size: 1.2em; font-weight: bold; text-align: right; color: #007BFF;">Total: ${total}</p>
        </div>

        <div style="border: 1px solid #ccc; padding: 15px; border-radius: 8px;">
            <h3 style="color: #333;">Forma de Pagamento</h3>
            <p><strong>Método:</strong> ${formaPagamento === 'pix' ? 'Pix' : 'Depósito Bancário'}</p>
            <p>${dadosPagamento.replace(/\n/g, '<br>')}</p>
        </div>
    `;
    
    const opt = {
        margin: 10,
        filename: `pedido-${nome}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().from(conteudo).set(opt).save();
}

// --- Funções de Inicialização ---
document.addEventListener('DOMContentLoaded', () => {
    // Lógica para a página da loja (loja.html)
    if (document.getElementById('lista-produtos')) {
        exibirProdutos();
        const campoPesquisa = document.getElementById('campo-pesquisa');
        if (campoPesquisa) {
            campoPesquisa.addEventListener('keyup', filtrarProdutos);
        }
    }

    // Lógica para a página do carrinho (carrinho.html)
    if (document.getElementById('itens-carrinho')) {
        exibirItensDoCarrinho();
        const carrinhoContainer = document.getElementById('itens-carrinho');
        const formFinalizarPedido = document.getElementById('form-finalizar-pedido');
        const btnLimparCarrinho = document.getElementById('btn-limpar-carrinho');
        const radioPagamento = document.querySelectorAll('input[name="pagamento"]');
        const infoPixDiv = document.getElementById('info-pix');
        const infoDepositoDiv = document.getElementById('info-deposito');

        carrinhoContainer.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            if (e.target.classList.contains('btn-remover')) {
                removerDoCarrinho(id);
            } else if (e.target.classList.contains('btn-quantidade')) {
                const action = e.target.dataset.action;
                gerenciarQuantidade(id, action);
            }
        });

        if (btnLimparCarrinho) {
            btnLimparCarrinho.addEventListener('click', limparCarrinho);
        }
        
        if (formFinalizarPedido) {
            formFinalizarPedido.addEventListener('submit', gerarPDF);
        }

        if (radioPagamento) {
            radioPagamento.forEach(radio => {
                radio.addEventListener('change', () => {
                    if (radio.value === 'pix') {
                        infoPixDiv.style.display = 'block';
                        infoDepositoDiv.style.display = 'none';
                    } else {
                        infoPixDiv.style.display = 'none';
                        infoDepositoDiv.style.display = 'block';
                    }
                });
            });
        }
    }
    
    atualizarContadorCarrinho();
});