// Usuário do GitHub que será exibido na página
const usuario = 'nerKye';

document.addEventListener('DOMContentLoaded', function () {
    buscaPerfil(usuario);
});

async function buscaPerfil(nomeDeUsuario) {
    const avatar = document.getElementById('avatar');
    const nome = document.getElementById('name');
    const username = document.getElementById('username');
    const repos = document.getElementById('repos');
    const seguidores = document.getElementById('followers');
    const seguindo = document.getElementById('following');
    const link = document.getElementById('link');
    const erro = document.getElementById('error');

    try {
        // Requisição Ajax com a Fetch API
        const resposta = await fetch('https://api.github.com/users/' + nomeDeUsuario);

        // O fetch só cai no catch quando não há conexão.
        // Erros como 404 (usuário não existe) ou 403 (limite de requisições) precisam ser lançados aqui.
        if (!resposta.ok) {
            throw new Error(mensagemDeErro(resposta.status));
        }

        const dados = await resposta.json();

        avatar.src = dados.avatar_url;
        avatar.alt = 'Foto de perfil de ' + (dados.name || dados.login);
        nome.textContent = dados.name || dados.login;
        username.textContent = '@' + dados.login;
        repos.textContent = dados.public_repos;
        seguidores.textContent = dados.followers;
        seguindo.textContent = dados.following;
        link.href = dados.html_url;
    } catch (e) {
        // TypeError = a requisição nem chegou ao servidor (sem internet, por exemplo)
        const mensagem = e instanceof TypeError
            ? 'Não foi possível conectar à API do GitHub. Verifique sua internet.'
            : e.message;

        nome.textContent = 'Não foi possível carregar o perfil';
        erro.textContent = mensagem;
        erro.hidden = false;
        link.hidden = true;
    }
}

function mensagemDeErro(status) {
    if (status === 404) {
        return 'Usuário não encontrado no GitHub.';
    }

    if (status === 403) {
        return 'Limite de consultas à API do GitHub atingido. Tente de novo daqui a pouco.';
    }

    return 'Erro ' + status + ' ao buscar os dados. Tente novamente mais tarde.';
}
