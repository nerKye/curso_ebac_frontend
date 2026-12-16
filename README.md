# Exercício SASS

CSS do projeto do material de apoio convertido para SASS (sintaxe SCSS), usando variáveis e módulos.

## Estrutura

```
src/styles/
├── main.scss        # arquivo principal: junta os módulos com @use
├── _variables.scss  # cores, fonte, largura do container e breakpoints
├── _mixins.scss     # mixin ate(tablet | mobile) para as media queries
├── _base.scss       # reset, body, listas e .container
├── _header.scss     # cabeçalho e menu
└── _products.scss   # seção e cards de produtos
styles.css           # CSS gerado a partir do SASS (é o que o index.html usa)
```

## Como compilar

```bash
npm install
npm run build   # gera o styles.css
npm run watch   # recompila a cada alteração
```
