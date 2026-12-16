# Exercício Grunt

Página de perfil (a mesma do exercício de LESS) com um `Gruntfile.js` que automatiza duas tarefas:

| Tarefa | Plugin | Entrada | Saída |
|---|---|---|---|
| `less` | grunt-contrib-less | `src/less/main.less` | `dist/css/main.min.css` (comprimido) |
| `uglify` | grunt-contrib-uglify | `src/js/main.js` | `dist/js/main.min.js` (de 487 B para 225 B) |

Também tem a tarefa `watch`, que recompila sozinha quando um `.less` ou `.js` muda.

## Como usar

```bash
npm install
npx grunt         # roda less + uglify
npx grunt watch   # fica observando as alterações
```

O `index.html` usa os arquivos da pasta `dist`. O JavaScript mostra uma saudação de acordo com o horário.
