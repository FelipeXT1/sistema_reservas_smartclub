document.addEventListener('DOMContentLoaded', () => {
    const nomeEspaco = localStorage.getItem('nomeEspacoFinal') || 'Espaço Selecionado';
    const diaFinal = localStorage.getItem('diaReservaSelecionado') || '30';
    const cpfSocio = localStorage.getItem('cpfSocio') || '000.000.000-00';
    
    const txtTitulo = document.getElementById('nome-espaco-pix');
    const btnCopiar = document.getElementById('btn-copiar-pix');
    const inputPix = document.getElementById('codigo-pix-input');

    // Mapeamento dos elementos da tabela
    const elEspaco = document.getElementById('resumo-espaco');
    const elData = document.getElementById('resumo-data');
    const elSocio = document.getElementById('resumo-socio');
    const elValor = document.getElementById('resumo-valor');

    // 1. Título do Header
    if (txtTitulo) {
        txtTitulo.innerText = nomeEspaco.toUpperCase();
    }

    // 2. Definir valor baseado no tipo de espaço
    let valorCobrado = "R$ 150,00";
    if (nomeEspaco.toLowerCase().includes('quiosque')) {
        valorCobrado = "R$ 80,00";
    } else if (nomeEspaco.toLowerCase().includes('salão') || nomeEspaco.toLowerCase().includes('salao')) {
        valorCobrado = "R$ 400,00";
    } else if (nomeEspaco.toLowerCase().includes('casarão') || nomeEspaco.toLowerCase().includes('casarao')) {
        valorCobrado = "R$ 600,00";
    }

    // 3. Injetar os dados linha por linha na tabela
    if (elEspaco) elEspaco.innerText = nomeEspaco;
    if (elData) elData.innerText = `${diaFinal} de Janeiro`;
    if (elSocio) elSocio.innerText = cpfSocio;
    if (elValor) elValor.innerText = valorCobrado;

    // 4. Ação de copiar código
    if (btnCopiar && inputPix) {
        btnCopiar.addEventListener('click', () => {
            inputPix.select();
            inputPix.setSelectionRange(0, 99999);
            navigator.clipboard.writeText(inputPix.value).then(() => {
                alert('📋 Código PIX copiado com sucesso!');
            });
        });
    }
});