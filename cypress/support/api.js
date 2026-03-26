import { faker } from '@faker-js/faker';

Cypress.Commands.add('geraToken', () => {
    cy.request('POST', Cypress.expose('apiUrl') + '/login', { email: 'fulano@qa.com', password: 'teste' }).then((resp) => {
        expect(resp.status).equal(200)
        expect(resp.body).to.have.property('message')
        expect(resp.body).to.have.property('authorization')
        cy.writeFile('cypress/fixtures/token.json', {token: resp.body.authorization})
    })
})

Cypress.Commands.add('cadastraProduto', () => {
    cy.fixture('token').then(it => {
        cy.request({method: 'POST', url: Cypress.expose('apiUrl') + '/produtos', headers: { Authorization: it.token,
        'Content-Type': 'application/json'
        }, body: { nome: faker.commerce.productName(), preco: 470, descricao: faker.commerce.product(), quantidade: 381} }).then((resp) => {
            expect(resp.status).equal(201)
            expect(resp.body).to.have.property('message')
            expect(resp.body.message).equal('Cadastro realizado com sucesso')
        })
    })
})

Cypress.Commands.add('deletaUsuario', () => {
    cy.fixture('usuario').then(it => {
        cy.request({method: 'DELETE', url: Cypress.expose('apiUrl') + '/usuarios/' + it.id, failOnStatusCode: false}).then(resp => {
        expect(resp.status).equal(400)
        expect(resp.body).to.have.property('message')    
        expect(resp.body.message).equal('Não é permitido excluir usuário com carrinho cadastrado')
        })
    })
})


Cypress.Commands.add('listaUsuarios', () => {
    cy.request(Cypress.expose('apiUrl') + '/usuarios').then(resp => {
        expect(resp.status).equal(200)
        expect(resp.body).to.have.property('quantidade')
        expect(resp.body).to.have.property('usuarios')
        expect(resp.body.usuarios[0]).to.have.property('nome')
        expect(resp.body.usuarios[0]).to.have.property('email')
        expect(resp.body.usuarios[0]).to.have.property('password')
        expect(resp.body.usuarios[0]).to.have.property('administrador')
        cy.writeFile('cypress/fixtures/usuario.json', {id: resp.body.usuarios[0]._id})
    })
})