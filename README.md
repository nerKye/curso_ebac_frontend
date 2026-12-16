# Orientação a Objetos em JavaScript

Exercício com classes, herança e instâncias, usando como tema os produtos de um mercado.

| Classe | Tipo | O que tem de diferente |
|---|---|---|
| `Produto` | Abstrata | Nome, preço e mercado. Não pode ser instanciada direto (`new.target`) e obriga as filhas a criarem `calculaTotal()` |
| `Hortifruti` | Herda de `Produto` | Preço por quilo e selo de orgânico |
| `Mercearia` | Herda de `Produto` | Preço por unidade, validade e 10% de desconto a partir de 3 unidades |
| `Fruta` | Herda de `Hortifruti` | Época de colheita e o método `estaNaEpoca()` |

Instâncias criadas: `tomate` e `alface` (Hortifruti), `arroz` (Mercearia) e `morango` (Fruta). O código monta uma lista de compras com elas e calcula o total.

## Como ver o resultado

- No terminal: `node main.js`
- No navegador: abra o `index.html` (o resultado aparece na página e no console)
