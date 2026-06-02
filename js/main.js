const fotosClube = [
    { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48', legenda: 'Nossos Quiosques Churrasqueiras' },
    { url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3', legenda: 'Mini Salão para Festas' },
    { url: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2', legenda: 'Espaço Casarão Histórico' },
    { url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3', legenda: 'Salão Social Amplo' }
];

let imagemAtual = 0;

function rotacionarFotos() {
    const imgElement = document.getElementById('carousel-img');
    const txtElement = document.getElementById('carousel-text');
    
    if (imgElement && txtElement) {
        imagemAtual = (imagemAtual + 1) % fotosClube.length;
        imgElement.src = fotosClube[imagemAtual].url;
        imgElement.alt = fotosClube[imagemAtual].legenda;
        txtElement.innerText = fotosClube[imagemAtual].legenda;
    }
}
setInterval(rotacionarFotos, 3000);

document.addEventListener('DOMContentLoaded', () => {
    const botoesFiltro = document.querySelectorAll('.filter-btn');
    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', () => {
            const espaco = botao.getAttribute('data-espaco');
            localStorage.setItem('tipoEspacoSelecionado', espaco);
            window.location.href = 'lista-espacos.html';
        });
    });
});
// CONTROLE DO MENU SUSPENSO COM FUNÇÃO DE SAIR (LOGOUT)
document.addEventListener('DOMContentLoaded', () => {
    const btnMenu = document.getElementById('btn-menu');
    const menuSuspenso = document.getElementById('menu-suspenso');
    const btnSairSistema = document.getElementById('btn-sair-sistema');

    // 1. Abre e fecha o menu ao clicar no botão hambúrguer ☰
    if (btnMenu && menuSuspenso) {
        btnMenu.addEventListener('click', (event) => {
            event.stopPropagation();
            menuSuspenso.classList.toggle('aberto');
        });

        // Fecha se clicar fora do menu
        document.body.addEventListener('click', () => {
            menuSuspenso.classList.remove('aberto');
        });
    }

    // 2. Lógica do Botão Sair da Conta
    if (btnSairSistema) {
        btnSairSistema.addEventListener('click', (event) => {
            event.preventDefault(); // Impede a página de subir pro topo ao clicar

            // Limpa as credenciais de sócio da memória do navegador
            localStorage.removeItem('usuarioLogado');
            localStorage.removeItem('cpfSocio');
            localStorage.removeItem('diaReservaSelecionado'); // Limpa também a data temporária

            alert('Você saiu do sistema com sucesso! Até logo.');

            // Manda o usuário limpo de volta para a página inicial (ou para a tela de login)
            window.location.href = 'index.html';
        });
    }
});