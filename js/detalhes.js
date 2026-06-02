/**
 * TELA DE DETALHES E RESERVA - CLUBE CCS
 * Código completo: Controle do Calendário, Trava de Sócio e Menu Suspenso
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. ATUALIZAR O TÍTULO DA PÁGINA COM O ESPAÇO SELECIONADO
    // ==========================================================================
    const nomeEspaco = localStorage.getItem('nomeEspacoFinal') || 'Espaço Selecionado';
    const tituloPagina = document.getElementById('titulo-detalhes');
    if (tituloPagina) {
        tituloPagina.innerText = nomeEspaco.toUpperCase();
    }


    // ==========================================================================
    // 2. LÓGICA DE SELEÇÃO DE DATAS NO CALENDÁRIO
    // ==========================================================================
    // Pega todos os quadradinhos de dias, ignorando os que têm o X vermelho (.day-blocked)
    const diasDisponiveis = document.querySelectorAll('.calendar-grid-days div:not(.day-blocked)');
    let diaSelecionadoElemento = null;

    // Limpa qualquer dia que tenha ficado salvo na memória de cliques anteriores
    localStorage.removeItem('diaReservaSelecionado');

    diasDisponiveis.forEach(dia => {
        // Deixa o cursor com a mãozinha de clique ao passar o mouse
        dia.style.cursor = 'pointer';

        dia.addEventListener('click', () => {
            // Se o usuário já tinha clicado em outro dia antes, reseta a cor dele para o padrão
            if (diaSelecionadoElemento) {
                diaSelecionadoElemento.style.backgroundColor = '#ffffff';
                diaSelecionadoElemento.style.color = '#666666';
                diaSelecionadoElemento.style.fontWeight = 'normal';
            }

            // Destaca o novo dia clicado com o azul escuro do clube
            dia.style.backgroundColor = '#2b364c';
            dia.style.color = '#ffffff';
            dia.style.fontWeight = 'bold';

            // Guarda esse elemento para podermos limpar o visual dele no próximo clique
            diaSelecionadoElemento = dia;

            // Pega apenas o número do dia (ex: "13") ignorando espaços em branco
            const numeroDia = dia.childNodes[0].textContent.trim();
            localStorage.setItem('diaReservaSelecionado', numeroDia);
            
            console.log(`Dia selecionado para reserva: ${numeroDia}`);
        });
    });


    // ==========================================================================
    // 3. AÇÃO DO BOTÃO VERMELHO "RESERVAR" (COM TRAVA DE SEGURANÇA)
    // ==========================================================================
    const botaoReservar = document.querySelector('.btn-reservar-coral');
    if (botaoReservar) {
        botaoReservar.addEventListener('click', () => {
            
           // VERIFICAÇÃO 1: O usuário fez login/informou o CPF?
            const usuarioLogado = localStorage.getItem('usuarioLogado');
            const cpfSocio = localStorage.getItem('cpfSocio');

            if (usuarioLogado !== 'sim' || !cpfSocio) {
                alert('🚨 Acesso Negado!\nVocê precisa se identificar como sócio antes de realizar uma reserva.');
                window.location.href = './login.html';
                return; 
            }

            // VERIFICAÇÃO 2: O usuário escolheu o dia no calendário?
            const diaFinal = localStorage.getItem('diaReservaSelecionado');
            if (!diaFinal) {
                alert('Por favor, selecione um dia disponível no calendário antes de clicar em reservar!');
                return;
            }

            // SE PASSOU PELAS TRAVAS: Em vez do alert antigo, envia para a tela de regras e pagamento!
            window.location.href = './regras-pagamento.html';
        });
    }


    // ==========================================================================
    // 4. CONTROLE DO MENU SUSPENSO (DROPDOWN)
    // ==========================================================================
    const btnMenu = document.getElementById('btn-menu');
    const menuSuspenso = document.getElementById('menu-suspenso');

    if (btnMenu && menuSuspenso) {
        // Abre e fecha o menu ao clicar no botão das 3 barrinhas (ou seta configurada com o id)
        btnMenu.addEventListener('click', (event) => {
            event.stopPropagation(); // Impede o clique de se espalhar pelo resto da tela
            menuSuspenso.classList.toggle('aberto');
        });

        // Fecha o menu automaticamente se o usuário clicar em qualquer outra parte em branco da tela
        document.body.addEventListener('click', () => {
            menuSuspenso.classList.remove('aberto');
        });
    }
});