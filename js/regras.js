document.addEventListener('DOMContentLoaded', () => {
    const nomeEspaco = localStorage.getItem('nomeEspacoFinal') || 'Espaço Selecionado';
    const diaFinal = localStorage.getItem('diaReservaSelecionado');
    const cpfSocio = localStorage.getItem('cpfSocio');
    
    const resumoReserva = document.getElementById('resumo-reserva');
    const chkTermos = document.getElementById('chk-termos');
    const btnPagamento = document.getElementById('btn-ir-pagamento');

    // 1. Exibe o resumo da reserva na caixinha do topo
    if (resumoReserva) {
        resumoReserva.innerHTML = `
            <strong>Local:</strong> ${nomeEspaco}<br>
            <strong>Data:</strong> ${diaFinal} de Janeiro<br>
            <strong>Locatário:</strong> ${cpfSocio}
        `;
    }

    // 2. Habilita/Desabilita o botão verde conforme o checkbox é marcado
    chkTermos.addEventListener('change', () => {
        if (chkTermos.checked) {
            btnPagamento.disabled = false;
            btnPagamento.style.opacity = '1';
            btnPagamento.style.cursor = 'pointer';
        } else {
            btnPagamento.disabled = true;
            btnPagamento.style.opacity = '0.5';
            btnPagamento.style.cursor = 'not-allowed';
        }
    });

    // 3. Ação do botão de pagamento
    btnPagamento.addEventListener('click', () => {
        // Redireciona para a nova tela de pagamento criada
        window.location.href = './tela-pagamento.html';
    });
});