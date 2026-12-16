# Exercício Ajax

O perfil da página agora é preenchido com dados reais da API do GitHub (`https://api.github.com/users/nerKye`), sem nada escrito à mão no HTML.

- A requisição é feita no `main.js` com a **Fetch API** (`async`/`await`).
- Tudo fica dentro de um **`try/catch`**: se a resposta não for `ok` (usuário inexistente, limite de requisições da API etc.), o código lança um erro com uma mensagem amigável, que aparece na página.
- São preenchidos: foto, nome, @usuário, número de repositórios, seguidores, seguindo e o link do botão "Ver no Github".

Para mostrar outro perfil, basta trocar a constante `usuario` no começo do `main.js`.
