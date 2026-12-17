# curso_ebac_frontend
Exercícios do curso Full Stack Designer da EBAC

## Branch exercicio_cypress

Testes end-to-end com Cypress para a [agenda de contatos](https://ebac-agenda-contatos-tan.vercel.app/).

Os testes ficam em `cypress/e2e/agenda.cy.js` e cobrem:

- **inclusão** de um contato novo
- **alteração** de um contato
- **remoção** de um contato

### Como rodar

```bash
npm install
npm test          # roda os testes no terminal
npm run cy:open   # abre a interface do Cypress
```

A cada push nesta branch, o GitHub Actions também roda os testes (veja a aba Actions).
