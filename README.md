# 🧪 Automação de Testes — SauceDemo

Projeto de testes automatizados end-to-end para o site [SauceDemo](https://www.saucedemo.com), utilizando **Cypress**.

O SauceDemo é uma aplicação web de e-commerce criada pela [Sauce Labs](https://saucelabs.com/) para prática de automação de testes.

---

## 🛠 Tecnologias

- [Cypress](https://www.cypress.io/) v15.9.0
- JavaScript
- Node.js

---

## 📁 Estrutura do Projeto

```
cypress-testes/
├── cypress/
│   └── e2e/
│       ├── TesteLogins.cy.js            # Login com sucesso e credenciais inválidas
│       ├── TesteLoginsExtras.cy.js      # Usuário bloqueado, campos vazios, performance
│       ├── TesteCarrinho.cy.js          # Adicionar múltiplos itens ao carrinho
│       ├── TesteCarrinhoRemover.cy.js   # Remover itens e botão "Continue Shopping"
│       ├── TesteCompras.cy.js           # Fluxo completo de compra
│       ├── TesteCheckoutValidacao.cy.js # Validação de campos do checkout
│       ├── TesteCheckoutOverview.cy.js  # Subtotal, taxa e total no overview
│       ├── TesteDetalhesProduto.cy.js   # Página de detalhes do produto
│       ├── TesteFiltros.cy.js           # Ordenação por nome e preço
│       ├── TesteMenuNav.cy.js           # Menu lateral e logout
│       └── TesteAcessoRestrito.cy.js    # Proteção de rotas sem login
├── cypress.config.js
├── package.json
└── README.md
```

---

## 🚀 Como Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (v18+)

### Instalação

```bash
git clone https://github.com/MatheusYoshiura/cypress-testes.git
cd cypress-testes
npm install
```

### Executar todos os testes (headless)

```bash
npx cypress run
```

### Executar um teste específico

```bash
npx cypress run --spec "cypress/e2e/TesteLogins.cy.js"
```

### Abrir o Cypress (modo interativo)

```bash
npx cypress open
```

---

## 📋 Cenários de Teste

### Login (5 cenários)
| Cenário | Arquivo |
|---|---|
| Login com sucesso | `TesteLogins.cy.js` |
| Login com credenciais inválidas | `TesteLogins.cy.js` |
| Login com usuário bloqueado (`locked_out_user`) | `TesteLoginsExtras.cy.js` |
| Login com campos vazios | `TesteLoginsExtras.cy.js` |
| Login com `performance_glitch_user` | `TesteLoginsExtras.cy.js` |

### Carrinho (4 cenários)
| Cenário | Arquivo |
|---|---|
| Adicionar múltiplos itens | `TesteCarrinho.cy.js` |
| Remover item do carrinho | `TesteCarrinhoRemover.cy.js` |
| Remover item na página de produtos | `TesteCarrinhoRemover.cy.js` |
| Botão "Continue Shopping" | `TesteCarrinhoRemover.cy.js` |

### Compra e Checkout (9 cenários)
| Cenário | Arquivo |
|---|---|
| Fluxo completo de compra | `TesteCompras.cy.js` |
| Erro: checkout sem nome | `TesteCheckoutValidacao.cy.js` |
| Erro: checkout sem sobrenome | `TesteCheckoutValidacao.cy.js` |
| Erro: checkout sem CEP | `TesteCheckoutValidacao.cy.js` |
| Checkout com dados válidos | `TesteCheckoutValidacao.cy.js` |
| Validação do subtotal | `TesteCheckoutOverview.cy.js` |
| Validação da taxa | `TesteCheckoutOverview.cy.js` |
| Validação do total | `TesteCheckoutOverview.cy.js` |
| Botão Cancel no overview | `TesteCheckoutOverview.cy.js` |

### Produto e Filtros (5 cenários)
| Cenário | Arquivo |
|---|---|
| Detalhes e "Back to products" | `TesteDetalhesProduto.cy.js` |
| Ordenar por nome A-Z | `TesteFiltros.cy.js` |
| Ordenar por nome Z-A | `TesteFiltros.cy.js` |
| Ordenar por preço (menor → maior) | `TesteFiltros.cy.js` |
| Ordenar por preço (maior → menor) | `TesteFiltros.cy.js` |

### Menu e Acesso (4 cenários)
| Cenário | Arquivo |
|---|---|
| Logout | `TesteMenuNav.cy.js` |
| Itens do menu existem | `TesteMenuNav.cy.js` |
| Acesso restrito após logout | `TesteAcessoRestrito.cy.js` |
| Tela de login sem elementos logados | `TesteAcessoRestrito.cy.js` |

**Total: 27 cenários de teste**

---

## 📝 Autor

Matheus — [GitHub](https://github.com/MatheusYoshiura)
