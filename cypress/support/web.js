Cypress.Commands.add('cadastro', (name, email, password) => { 
    cy.validaTituloLogin()
    cy.get('[data-testid = "cadastrar"]').click()
    cy.validaTituloCadastro()
    cy.get('#nome').type(name)
    cy.get('#email').type(email)
    cy.get('#password').type(password)
    cy.get('[data-testid = "cadastrar"]').click()
})

Cypress.Commands.add('login', (email, password) => { 
    cy.validaTituloLogin()
    cy.get('#email').type(email)
    cy.get('#password').type(password)
    cy.get('[data-testid = "entrar"]').click()
})

Cypress.Commands.add('validaLoginInvalido', () => {
    cy.fixture('web').then(it =>  cy.get('.alert span').last().should('text', it.loginError) )
})

Cypress.Commands.add('validaTituloLogin', () => { 
    cy.fixture('web').then(it => cy.get('.font-robot').should('text', it.titleLogin) )
})

Cypress.Commands.add('validaTituloCadastro', () => { 
    cy.fixture('web').then(it => cy.get('.font-robot').should('text', it.titleRegister) )
})

Cypress.Commands.add('validaCadastro', () => {
    cy.fixture('web').then(it => cy.get('.alert-link').should('text', it.registerSuccess) )
})

Cypress.Commands.add('validaTituloHome', () => { 
    cy.fixture('web').then(it => cy.get('h1').first().should('text', it.titleHome) )
})