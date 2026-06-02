document.addEventListener('DOMContentLoaded', () => {
    const nomeEspaco = localStorage.getItem('nomeEspacoFinal') || 'Espaço Selecionado';
    const diaFinal = localStorage.getItem('diaReservaSelecionado') || '30';
    const cpfSocio = localStorage.getItem('cpfSocio') || '000.000.000-00';
    
    // Mapeamento dos elementos da tabela de sucesso
    const elEspaco = document.getElementById('sucesso-espaco');
    const elData = document.getElementById('sucesso-data');
    const elSocio = document.getElementById('sucesso-socio');
    const elValor = document.getElementById('sucesso-valor');

    // Definir o valor baseado no tipo de espaço cadastrado
    let valorCobrado = "R$ 150,00";
    if (nomeEspaco.toLowerCase().includes('quiosque')) {
        valorCobrado = "R$ 80,00";
    } else if (nomeEspaco.toLowerCase().includes('salão') || nomeEspaco.toLowerCase().includes('salao')) {
        valorCobrado = "R$ 400,00";
    } else if (nomeEspaco.toLowerCase().includes('casarão') || nomeEspaco.toLowerCase().includes('casarao')) {
        valorCobrado = "R$ 600,00";
    }

    // Injetar os dados na tabela para visualização do usuário
    if (elEspaco) elEspaco.innerText = nomeEspaco;
    if (elData) elData.innerText = `${diaFinal} de Janeiro`;
    if (elSocio) elSocio.innerText = cpfSocio;
    if (elValor) elValor.innerText = valorCobrado;

    // Limpar o dia selecionado para evitar que uma nova reserva comece com o mesmo dia antigo marcado por engano
    localStorage.removeItem('diaReservaSelecionado');
});