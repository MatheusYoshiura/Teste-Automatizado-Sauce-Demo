describe('Funcionalidade do Carrinho', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve adicionar vários itens e garantir que eles estão no carrinho', () => {
        // Lista de produtos que queremos comprar (nossa "Expectativa")
        const produtosAlvo = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt'
        ];

        // 1. Adiciona os produtos clicando nos botões específicos
        // Dica: No SauceDemo, os IDs dos botões são baseados no nome do produto
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

        // 2. Valida o contador do carrinho (Badge)
        // Se adicionamos 3 itens, o número '3' deve aparecer no ícone
        cy.get('.shopping_cart_badge').should('have.text', '3');

        // 3. Entra na página do carrinho
        cy.get('.shopping_cart_link').click();

        // 4. Garante que estamos na página certa
        cy.url().should('include', '/cart.html');

        // 5. Valida se a quantidade de linhas no carrinho é 3
        cy.get('.cart_item').should('have.length', 3);

        // 6. Valida se os nomes dos produtos no carrinho são os que escolhemos
        cy.get('.inventory_item_name').each(($el) => {
            // Pega o texto do item atual que está na tela
            const textoDoItem = $el.text();

            // Verifica se esse texto existe na nossa lista 'produtosAlvo'
            expect(produtosAlvo).to.include(textoDoItem);
        });
    });

});