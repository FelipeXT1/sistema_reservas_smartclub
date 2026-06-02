document.addEventListener('DOMContentLoaded', () => {
    const inputNum = document.getElementById('novo-num-cartao');
    const inputValidade = document.getElementById('novo-validade-cartao');
    const inputCvv = document.getElementById('novo-cvv-cartao');
    const inputNome = document.getElementById('novo-nome-cartao');
    const btnSalvar = document.getElementById('btn-salvar-novo-cartao');

    // Elementos do cartão de Preview (Topo)
    const previewNumero = document.getElementById('preview-numero');
    const previewNome = document.getElementById('preview-nome');
    const previewValidade = document.getElementById('preview-validade');

    // 1. Máscara e Preview para o Número do Cartão
    inputNum.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        v = v.replace(/(\d{4})(?=\d)/g, '$1 ');
        e.target.value = v;
        previewNumero.innerText = v || "•••• •••• •••• ••••";
    });

    // 2. Preview para Nome do Titular
    inputNome.addEventListener('input', (e) => {
        previewNome.innerText = e.target.value.toUpperCase() || "NOME DO SÓCIO";
    });

    // 3. Máscara e Preview para Validade
    inputValidade.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        if (v.length > 2) {
            v = v.substring(0, 2) + '/' + v.substring(2, 4);
        }
        e.target.value = v;
        previewValidade.innerText = v || "MM/AA";
    });

    // 4. Travar letras no CVV
    inputCvv.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
    });

    // 5. Ação do Botão Verde SALVAR
    if (btnSalvar) {
        btnSalvar.addEventListener('click', () => {
            if (!inputNum.value || !inputNome.value || !inputValidade.value || !inputCvv.value) {
                alert('⚠️ Por favor, preencha todos os campos do cartão antes de salvar.');
                return;
            }

            // Pega os últimos 4 dígitos digitados para exibir na tela anterior
            const numeroLimpo = inputNum.value.replace(/\s/g, '');
            const ultimosDigitos = numeroLimpo.substring(numeroLimpo.length - 4);

            // Cria o objeto com os dados básicos do novo cartão
            const novoCartao = {
                id: 'cartao-' + Date.now(), // Gera um ID único baseado no tempo
                final: ultimosDigitos,
                titular: inputNome.value,
                bandeira: 'Visa' // Exemplo fixo, pode ser expandido depois
            };

            // Pega a lista de cartões já salvos ou cria uma vazia
            let cartoesSalvos = JSON.parse(localStorage.getItem('cartoesClubeCCS')) || [];
            
            // Adiciona o novo cartão na lista
            cartoesSalvos.push(novoCartao);
            
            // Salva de volta no localStorage do navegador
            localStorage.setItem('cartoesClubeCCS', JSON.stringify(cartoesSalvos));

            // Define este novo cartão como o selecionado automaticamente para o pagamento
            localStorage.setItem('cartaoSelecionadoId', novoCartao.id);

            alert('💳 Novo cartão cadastrado com sucesso!');
            window.location.href = 'cartao-pagamento.html';
        });
    }
});