// Mostra o nome da imagem clicada na legenda abaixo da galeria
document.addEventListener('DOMContentLoaded', function () {
    const imagens = document.querySelectorAll('.galeria img');
    const legenda = document.getElementById('legenda');

    imagens.forEach(function (imagem) {
        imagem.addEventListener('click', function () {
            const descricao = imagem.getAttribute('alt');
            legenda.textContent = 'Você selecionou: ' + descricao;
        });
    });
});
