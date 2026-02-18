describe('Funcionalidade de Filtros (Ordenação)', () => {

    // Login antes de cada teste para garantir que estamos na página de produtos
    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve ordenar por Preço (Menor para Maior)', () => {
        // 1. Seleciona a opção "Price (low to high)" no dropdown
        // O valor 'lohi' é o value="" da opção no HTML
        cy.get('[data-test="product-sort-container"]').select('lohi');

        // 2. Captura todos os elementos de preço
        cy.get('.inventory_item_price').then(($prices) => {

            // 3. Transforma os elementos HTML em um array de números
            const precosNaTela = Cypress._.map($prices, (el) => {
                // Remove o cifrão ($) e converte para número decimal
                return parseFloat(el.innerText.replace('$', ''));
            });

            // 4. Cria uma cópia do array e a ordena manualmente para ter a "ordem perfeita"
            const precosOrdenados = [...precosNaTela].sort((a, b) => a - b);

            // 5. Compara o que está na tela com a ordem perfeita
            expect(precosNaTela).to.deep.equal(precosOrdenados);
        });
    });

    it('Deve ordenar por Nome (Z para A)', () => {
        // 1. Seleciona a opção "Name (Z to A)"
        cy.get('[data-test="product-sort-container"]').select('za');

        // 2. Captura todos os títulos de produtos
        cy.get('.inventory_item_name').then(($titles) => {

            // 3. Transforma elementos em array de textos
            const nomesNaTela = Cypress._.map($titles, 'innerText');

            // 4. Cria a versão ordenada (Z-A é o reverso da ordem alfabética)
            const nomesOrdenados = [...nomesNaTela].sort().reverse();

            // 5. Valida
            expect(nomesNaTela).to.deep.equal(nomesOrdenados);
        });
    });

});

describe('Funcionalidade de Filtros Restantes', () => {

    beforeEach(() => {
        cy.visit('/');
        // Faz o login para acessar a área de produtos
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    // CENÁRIO 1: Nome de A a Z
    it('Deve ordenar por Nome (A para Z)', () => {
        // 1. Seleciona a opção 'az' (Name (A to Z))
        cy.get('[data-test="product-sort-container"]').select('az');

        // 2. Captura os nomes na tela
        cy.get('.inventory_item_name').then(($itens) => {

            // Transforma o HTML em uma lista de textos simples
            const nomesNaTela = Cypress._.map($itens, 'innerText');

            // CRIA O GABARITO: Faz uma cópia e ordena alfabeticamente
            const nomesGabarito = [...nomesNaTela].sort();

            // 3. Compara se a tela está igual ao gabarito
            expect(nomesNaTela).to.deep.equal(nomesGabarito);
        });
    });

    // CENÁRIO 2: Preço do Maior para o Menor
    it('Deve ordenar por Preço (Maior para Menor)', () => {
        // 1. Seleciona a opção 'hilo' (High to Low)
        cy.get('[data-test="product-sort-container"]').select('hilo');

        // 2. Captura os preços na tela
        cy.get('.inventory_item_price').then(($precos) => {

            // Transforma HTML em números (tira o $ e vira número)
            const precosNaTela = Cypress._.map($precos, (el) => {
                return parseFloat(el.innerText.replace('$', ''));
            });

            // CRIA O GABARITO: Faz cópia e ordena decrescente (b - a)
            const precosGabarito = [...precosNaTela].sort((a, b) => b - a);

            // 3. Compara
            expect(precosNaTela).to.deep.equal(precosGabarito);
        });
    });

});