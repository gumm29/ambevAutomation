# Automaçao de Teste em Cypress

Este projeto utiliza o **Cypress** para testes automatizados de web e api.

---

## Instalação

Na pasta raiz do projeto, execute o comando abaixo

```bash
npm install
```

As bibliotecas usadas sao Cypress e Faker
---

## Executando os testes

### Abrir o Cypress (modo interativo)

```bash
npx cypress open
```

---

###  Rodar os testes no terminal

```bash
npx cypress run
```

---

## Pré-requisitos

* Node.js instalado (versão recomendada: 16+)
* npm ou yarn

---

## Estrutura do projeto

```
cypress/
  ├── e2e/        nas pastas API e WEB, onde estao divididos entre back e front
  ├── fixtures/   massas
  ├── support/    comandos customizados
```

---