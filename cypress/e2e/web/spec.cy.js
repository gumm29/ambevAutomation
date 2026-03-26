import { faker } from '@faker-js/faker';

describe('Cadastro', () => {
  it('Realizo um cadastro valido', () => {
    cy.visit(Cypress.expose('webUrl')) 
    cy.cadastro('teste', faker.internet.email(), '123')
    cy.validaCadastro()
  })
})

describe('Login', () => {
  it('Realizo um login valido', () => {
    cy.visit(Cypress.expose('webUrl')) 
    cy.login('teste123@teste123.com', '123456')
    cy.validaTituloHome()
  })

  it('Realizo um login invalido', () => {
    cy.visit(Cypress.expose('webUrl')) 
    cy.login('123@teste.com', '123')
    cy.validaLoginInvalido()
  })
})