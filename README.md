# Exercício Gulp

Projeto com um `gulpfile.js` que automatiza três tarefas:

| Tarefa | O que faz | Entrada | Saída |
|---|---|---|---|
| `styles` | Compila o SASS e gera CSS comprimido | `src/styles/main.scss` | `dist/css/main.css` |
| `images` | Comprime as imagens do material de apoio | `src/images/` | `dist/images/` |
| `scripts` | Minifica o JavaScript | `src/scripts/main.js` | `dist/js/main.js` |

Resultado da compressão das imagens: de 1,9 MB para 1,1 MB (cerca de 39% menor).

## Como usar

```bash
npm install
npm run build   # roda as três tarefas (gulp)
npm run watch   # recompila sozinho a cada alteração
```

Também dá para rodar uma tarefa só: `npx gulp styles`, `npx gulp images` ou `npx gulp scripts`.

O `index.html` usa os arquivos da pasta `dist`. Clique numa foto para ver a descrição (é o JavaScript minificado funcionando).
