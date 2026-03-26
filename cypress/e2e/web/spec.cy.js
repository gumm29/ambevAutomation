import { faker } from '@faker-js/faker';

beforeEach(() => cy.visit(Cypress.expose('webUrl'))  )

describe('Cadastro', () => {
  it('Realizo um cadastro valido', () => {
    cy.cadastro('teste', faker.internet.email(), '123')
    cy.validaCadastro()
  })
})

describe('Login', () => {
  it('Realizo um login valido', () => { 
    cy.login('teste123@teste123.com', '123456')
    cy.validaTituloHome()
  })

  it('Realizo um login invalido', () => {
    cy.login('123@teste.com', '123')
    cy.validaLoginInvalido()
  })
})