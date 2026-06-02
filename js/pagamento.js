document.addEventListener('DOMContentLoaded', () => {
    const nomeEspaco = localStorage.getItem('nomeEspacoFinal') || 'Espaço Selecionado';
    const txtTitulo = document.getElementById('nome-espaco-pagamento');
    const txtValor = document.getElementById('valor-reserva');

    // 1. Atualiza o cabeçalho com o nome do espaço em letras maiúsculas
    if (txtTitulo) {
        txtTitulo.innerText = nomeEspaco.toUpperCase();
    }

    // 2. Define um valor dinâmico simples dependendo do local
    let valorCobrado = "R$ 150,00"; // valor padrão
    if (nomeEspaco.toLowerCase().includes('quiosque')) {
        valorCobrado = "R$ 80,00";
    } else if (nomeEspaco.toLowerCase().includes('salão') || nomeEspaco.toLowerCase().includes('salao')) {
        valorCobrado = "R$ 400,00";
    } else if (nomeEspaco.toLowerCase().includes('casarão') || nomeEspaco.toLowerCase().includes('casarao')) {
        valorCobrado = "R$ 600,00";
    }

    if (txtValor) {
        txtValor.innerText = valorCobrado;
    }

    // 3. Configura as ações dos botões de pagamento
    const btnPix = document.getElementById('opcao-pix');
    const btnCartao = document.getElementById('opcao-cartao');

    if (btnPix) {
        btnPix.addEventListener('click', () => {
            // Direciona o usuário para a tela final do PIX Copia e Cola
            window.location.href = './pix-pagamento.html';
        });
    }

    if (btnCartao) {
        btnCartao.addEventListener('click', () => {
            // Direciona para a nova tela de dados do cartão criada
            window.location.href = './cartao-pagamento.html';
        });
    }
});