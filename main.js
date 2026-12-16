const form = document.getElementById('form-numeros');
const campoA = document.getElementById('campo-a');
const campoB = document.getElementById('campo-b');
const mensagem = document.getElementById('mensagem');

function validaNumeros(numeroA, numeroB) {
    return numeroB > numeroA;
}

function mostraMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = 'mensagem mensagem--' + tipo;
}

form.addEventListener('submit', function (evento) {
    evento.preventDefault();

    if (campoA.value === '' || campoB.value === '') {
        mostraMensagem('Preencha os dois campos antes de enviar.', 'erro');
        return;
    }

    const numeroA = parseFloat(campoA.value);
    const numeroB = parseFloat(campoB.value);

    if (validaNumeros(numeroA, numeroB)) {
        mostraMensagem('Formulário válido! ' + numeroB + ' é maior que ' + numeroA + '.', 'sucesso');
        form.reset();
    } else {
        mostraMensagem('Formulário inválido: o número B (' + numeroB + ') precisa ser maior que o número A (' + numeroA + ').', 'erro');
    }
});
