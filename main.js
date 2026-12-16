$(document).ready(function () {
    // Cadastra a tarefa ao enviar o formulário
    $('#form-tarefa').on('submit', function (evento) {
        evento.preventDefault();

        const nomeTarefa = $('#nome-tarefa').val().trim();

        if (nomeTarefa === '') {
            $('#nome-tarefa').focus();
            return;
        }

        const novaTarefa = $('<li></li>').text(nomeTarefa);
        $('#lista-tarefas').append(novaTarefa);
        novaTarefa.hide().fadeIn(200);

        $('#nome-tarefa').val('').focus();
        atualizaListaVazia();
    });

    // Ao clicar em um item, risca o texto (ou tira o risco, se clicar de novo)
    $('#lista-tarefas').on('click', 'li', function () {
        $(this).toggleClass('concluida');
    });

    function atualizaListaVazia() {
        if ($('#lista-tarefas li').length > 0) {
            $('#lista-vazia').hide();
        } else {
            $('#lista-vazia').show();
        }
    }
});
