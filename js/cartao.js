document.addEventListener('DOMContentLoaded', () => {
    const nomeEspaco = localStorage.getItem('nomeEspacoFinal') || 'Espaço Selecionado';
    const diaFinal = localStorage.getItem('diaReservaSelecionado') || '30';
    const cpfSocio = localStorage.getItem('cpfSocio') || '000.000.000-00';
    
    // Mapeamento da tabela
    const elEspaco = document.getElementById('cartao-espaco');
    const elData = document.getElementById('cartao-data');
    const elSocio = document.getElementById('cartao-socio');
    const elValor = document.getElementById('cartao-valor');

    // Elementos e Botões da tela
    const containerCartoes = document.querySelector('.cartoes-disponiveis-container');
    const btnAdicionar = document.getElementById('btn-adicionar-cartao');
    const btnConcluir = document.getElementById('btn-concluir-cartao');

    // 1. Definir valor baseado no tipo de espaço
    let valorCobrado = "R$ 150,00";
    if (nomeEspaco.toLowerCase().includes('quiosque')) {
        valorCobrado = "R$ 80,00";
    } else if (nomeEspaco.toLowerCase().includes('salão') || nomeEspaco.toLowerCase().includes('salao')) {
        valorCobrado = "R$ 400,00";
    } else if (nomeEspaco.toLowerCase().includes('casarão') || nomeEspaco.toLowerCase().includes('casarao')) {
        valorCobrado = "R$ 600,00";
    }

    // 2. Injetar dados na tabela de resumo
    if (elEspaco) elEspaco.innerText = nomeEspaco;
    if (elData) elData.innerText = `${diaFinal} de Janeiro`;
    if (elSocio) elSocio.innerText = cpfSocio;
    if (elValor) elValor.innerText = valorCobrado;

    // ==========================================================================
    // 3. CARREGAR E RENDERIZAR OS CARTÕES DINAMICAMENTE
    // ==========================================================================
    if (containerCartoes) {
        // Busca os cartões do localStorage
        const cartoesSalvos = JSON.parse(localStorage.getItem('cartoesClubeCCS')) || [];
        
        // Mantém apenas o label "SELECIONE O CARTÃO:" e remove os cartões mocados antigos do HTML
        containerCartoes.innerHTML = '<label style="font-size: 12px; font-weight: bold; color: #555;">SELECIONE O CARTÃO:</label>';

        if (cartoesSalvos.length === 0) {
            // Caso não tenha nenhum cartão cadastrado ainda, avisa o usuário
            const msgVazio = document.createElement('p');
            msgVazio.innerText = "Nenhum cartão cadastrado. Clique abaixo para adicionar.";
            msgVazio.style.cssText = "font-size: 13px; color: #888; padding: 10px 0; text-align: center;";
            containerCartoes.appendChild(msgVazio);
        } else {
            // Verifica qual ID de cartão estava pré-selecionado (ou pega o primeiro da lista)
            let idSelecionado = localStorage.getItem('cartaoSelecionadoId') || cartoesSalvos[0].id;

            // Loop para criar a estrutura HTML para cada cartão salvo
            cartoesSalvos.forEach(cartao => {
                const itemCartao = document.createElement('div');
                itemCartao.className = `cartao-item-selecionavel ${cartao.id === idSelecionado ? 'ativo' : ''}`;
                itemCartao.setAttribute('data-id', cartao.id);

                itemCartao.innerHTML = `
                    <i class="fa-solid fa-credit-card" style="font-size: 20px; color: #2b364c;"></i>
                    <div style="flex: 1; font-size: 14px;">
                        <strong>${cartao.bandeira} Final ${cartao.final}</strong><br>
                        <span style="font-size: 12px; color: #777;">${cartao.titular}</span>
                    </div>
                    <i class="fa-solid fa-circle-check icone-check" style="color: #2b364c; display: ${cartao.id === idSelecionado ? 'block' : 'none'};"></i>
                `;

                // Evento de clique para SELECIONAR o cartão
                itemCartao.addEventListener('click', () => {
                    // Remove o estilo ativo de todos
                    document.querySelectorAll('.cartao-item-selecionavel').forEach(el => {
                        el.classList.remove('ativo');
                        el.querySelector('.icone-check').style.display = 'none';
                    });

                    // Adiciona o estilo ativo apenas no que foi clicado
                    itemCartao.classList.add('ativo');
                    itemCartao.querySelector('.icone-check').style.display = 'block';

                    // Salva a escolha atual na memória
                    localStorage.setItem('cartaoSelecionadoId', cartao.id);
                });

                containerCartoes.appendChild(itemCartao);
            });
        }
    }

    // 4. Ação do Botão Vermelho ADICIONAR CARTÃO
    if (btnAdicionar) {
        btnAdicionar.addEventListener('click', () => {
            window.location.href = './cadastro-cartao.html';
        });
    }

    // 5. Ação do Botão Verde CONCLUIR PAGAMENTO
    // 5. Ação do Botão Verde CONCLUIR PAGAMENTO (ATUALIZADO)
    if (btnConcluir) {
        btnConcluir.addEventListener('click', () => {
            const cartoesSalvos = JSON.parse(localStorage.getItem('cartoesClubeCCS')) || [];
            
            if (cartoesSalvos.length === 0) {
                alert('⚠️ Você precisa adicionar ao menos um cartão antes de concluir o pagamento.');
                return;
            }

            // Redireciona diretamente para a nova tela de sucesso construída!
            window.location.href = './sucesso-pagamento.html';
        });
    }
});