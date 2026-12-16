// Mostra uma saudação de acordo com o horário de quem visita a página
document.addEventListener('DOMContentLoaded', function () {
    const saudacao = document.getElementById('saudacao');
    const hora = new Date().getHours();
    let mensagem;

    if (hora < 12) {
        mensagem = 'Bom dia!';
    } else if (hora < 18) {
        mensagem = 'Boa tarde!';
    } else {
        mensagem = 'Boa noite!';
    }

    saudacao.textContent = mensagem + ' Que bom ter você por aqui.';
});
