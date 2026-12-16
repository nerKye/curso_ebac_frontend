# Boas práticas de CSS: metodologia BEM

As classes do HTML do material de apoio foram renomeadas seguindo o BEM (Bloco, Elemento, Modificador):

| Antes | Depois | Tipo |
|---|---|---|
| `.produtos` | `.produtos` | Bloco |
| `.produto` | `.produto` | Bloco |
| `.produto-imagem` | `.produto__imagem` | Elemento |
| `.produto-nome` | `.produto__nome` | Elemento |
| `.produto-descricao` | `.produto__descricao` | Elemento |
| `.em-destaque` | `.produto--destaque` | Modificador |

O estilo foi escrito em SASS (`scss/main.scss`), usando `&__` para os elementos e `&--` para o modificador, e compilado para `main.css`, que é o arquivo usado pelo `index.html`.

O resultado é idêntico ao projeto original: comparei os estilos calculados de todos os elementos no navegador e não houve nenhuma diferença.

```bash
npm install
npm run build   # gera o main.css a partir do scss/main.scss
```
