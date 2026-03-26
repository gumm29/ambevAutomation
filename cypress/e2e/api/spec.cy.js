describe('Usuarios', () => {
  it('lista usuarios', () => {
    cy.listaUsuarios()
  })

  it('deleta usuario', () => {
    cy.deletaUsuario()
  })
})

describe('Produtos', () => {
  it('cadastra produto', () => {
    cy.geraToken()
    cy.cadastraProduto()
  })
})