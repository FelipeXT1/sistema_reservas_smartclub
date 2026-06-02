document.addEventListener('DOMContentLoaded', () => {
    const btnEntrar = document.getElementById('btn-entrar');
    const btnNaoSocio = document.getElementById('btn-nao-socio');
    const inputCpf = document.getElementById('cpf-usuario');

    // Máscara simples para formatar o CPF enquanto digita (000.000.000-00)
    inputCpf.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 3) value = value.substring(0,3) + '.' + value.substring(3);
        if (value.length > 7) value = value.substring(0,7) + '.' + value.substring(7);
        if (value.length > 11) value = value.substring(0,11) + '-' + value.substring(11);
        e.target.value = value;
    });

    // Ação do botão ENTRAR
    btnEntrar.addEventListener('click', () => {
        const cpfLimpo = inputCpf.value.replace(/\D/g, '');

        if (cpfLimpo.length !== 11) {
            alert('Por favor, informe um CPF válido com 11 dígitos.');
            return;
        }

        // Armazena que o usuário fez login com sucesso
        localStorage.setItem('usuarioLogado', 'sim');
        localStorage.setItem('cpfSocio', inputCpf.value);

        // Avança para a tela principal de categorias
        window.location.href = 'index.html';
    });

    // Ação do botão NÃO SOU SÓCIO
    btnNaoSocio.addEventListener('click', () => {
        alert('A reserva de espaços é exclusiva para funcionários e sócios do clube.');
    });
});