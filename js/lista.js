document.addEventListener('DOMContentLoaded', () => {
    const tipoEspaco = localStorage.getItem('tipoEspacoSelecionado');
    const tituloPagina = document.getElementById('titulo-lista');
    const containerLista = document.getElementById('lista-opcoes');

    if (!containerLista) return;

    if (tipoEspaco === 'quiosques') {
        tituloPagina.innerText = 'Quiosques';
        for (let i = 1; i <= 19; i++) {
            criarLinhaNaLista(`Quiosque ${i}`, containerLista);
        }
    } else {
        let nomeFormatado = 'Espaço Desejado';
        if (tipoEspaco === 'mini-salao') nomeFormatado = 'Mini Salão';
        if (tipoEspaco === 'casarao') nomeFormatado = 'Casarão';
        if (tipoEspaco === 'salao-social') nomeFormatado = 'Salão Social';

        tituloPagina.innerText = nomeFormatado;
        criarLinhaNaLista(nomeFormatado, containerLista);
    }
});

function criarLinhaNaLista(nomeEspaco, container) {
    const li = document.createElement('li');
    li.className = 'item-linha';
    li.innerText = nomeEspaco;
    li.addEventListener('click', () => {
        localStorage.setItem('nomeEspacoFinal', nomeEspaco);
        window.location.href = 'detalhes-espaco.html';
    });
    container.appendChild(li);
}
// CONTROLE DO MENU SUSPENSO PARA TODAS AS TELAS
document.addEventListener('DOMContentLoaded', () => {
    const btnMenu = document.getElementById('btn-menu');
    const menuSuspenso = document.getElementById('menu-suspenso');

    if (btnMenu && menuSuspenso) {
        // Abre e fecha ao clicar no botão hambúrguer ☰
        btnMenu.addEventListener('click', (event) => {
            event.stopPropagation(); // Impede o clique de propagar para o body
            menuSuspenso.classList.toggle('aberto');
        });

        // Fecha o menu automaticamente se o usuário clicar em qualquer outro lugar da tela
        document.body.addEventListener('click', () => {
            menuSuspenso.classList.remove('aberto');
        });
    }
});