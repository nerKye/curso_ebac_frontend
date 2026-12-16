# Exercício LESS

Página de perfil com links (GitHub, LinkedIn, Instagram e e-mail) usando os ícones do material de apoio, com o estilo escrito em LESS.

## Recursos do LESS usados

| Recurso | Onde |
|---|---|
| **Variáveis** | `less/variables.less`: fonte, espaçamento, raio e transição (`@espaco`, `@raio`…) |
| **Divisão dos arquivos** | `variables`, `base`, `perfil` e `links`, juntados com `@import` no `less/main.less` |
| **Escaping** | `~"screen and (max-width: 480px)"` na media query e `~"calc(100% - @{espaco} * 2)"` para o LESS não resolver o `calc` |
| **Mapas** | `@cores` (cores da página, lidas com `@cores[fundo]`) e `@redes` (cor de cada rede, percorrida com `each()` para gerar o hover de cada botão) |

## Como compilar

```bash
npm install
npm run build   # gera css/main.css a partir de less/main.less
```
