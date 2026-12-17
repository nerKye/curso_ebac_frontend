// Testes da agenda de contatos: inclusão, alteração e remoção.
// A agenda guarda os contatos só na memória, então cada teste começa com a lista original.

describe('Agenda de contatos', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.get('.contato').should('have.length.greaterThan', 0)
  })

  it('deve incluir um novo contato', () => {
    cy.get('.contato').its('length').then((quantidade) => {
      cy.get('input[type="text"]').type('Breno Neves')
      cy.get('input[type="email"]').type('breno.neves@exemplo.com')
      cy.get('input[type="tel"]').type('11987654321')
      cy.get('.adicionar').click()

      cy.get('.contato').should('have.length', quantidade + 1)
      cy.contains('h2', `${quantidade + 1} contatos na agenda`)
      cy.contains('.contato', 'Breno Neves')
        .should('contain', 'breno.neves@exemplo.com')
        .and('contain', '11987654321')

      // o formulário volta a ficar vazio
      cy.get('form input').each(($campo) => {
        cy.wrap($campo).should('have.value', '')
      })
    })
  })

  it('deve alterar um contato', () => {
    cy.get('.contato').its('length').then((quantidade) => {
      cy.get('.contato').first().find('li').first().invoke('text').then((nomeOriginal) => {
        cy.get('.contato').first().find('.edit').click()

        // o formulário recebe os dados do contato e mostra o botão Salvar
        cy.get('input[type="text"]').should('have.value', nomeOriginal)
        cy.get('.alterar').should('be.visible')

        cy.get('input[type="text"]').clear().type('Contato Alterado')
        cy.get('input[type="email"]').clear().type('alterado@exemplo.com')
        cy.get('input[type="tel"]').clear().type('21912345678')
        cy.get('.alterar').click()

        cy.get('.contato').first()
          .should('contain', 'Contato Alterado')
          .and('contain', 'alterado@exemplo.com')
          .and('contain', '21912345678')
        cy.contains('.contato', nomeOriginal).should('not.exist')

        // alterar não cria nem apaga contatos
        cy.get('.contato').should('have.length', quantidade)
        cy.get('.adicionar').should('be.visible')
      })
    })
  })

  it('deve remover um contato', () => {
    cy.get('.contato').its('length').then((quantidade) => {
      cy.get('.contato').last().find('li').first().invoke('text').then((nome) => {
        cy.get('.contato').last().find('.delete').click()

        cy.get('.contato').should('have.length', quantidade - 1)
        cy.contains('h2', `${quantidade - 1} contatos na agenda`)
        cy.contains('.contato', nome).should('not.exist')
      })
    })
  })
})
