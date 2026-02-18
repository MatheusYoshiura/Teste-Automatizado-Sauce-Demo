describe('Funcionalidade de Remover do Carrinho', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve remover um produto do carrinho e atualizar o badge', () => {
        // 1. Adiciona 2 produtos
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        cy.get('.shopping_cart_badge').should('have.text', '2');

        // 2. Vai para o carrinho
        cy.get('.shopping_cart_link').click();
        cy.get('.cart_item').should('have.length', 2);

        // 3. Remove o primeiro produto (Backpack)
        cy.get('[data-test="remove-sauce-labs-backpack"]').click();

        // 4. Valida que agora só tem 1 item
        cy.get('.cart_item').should('have.length', 1);
        cy.get('.shopping_cart_badge').should('have.text', '1');

        // 5. Valida que o item restante é o Bike Light
        cy.get('.inventory_item_name').should('have.text', 'Sauce Labs Bike Light');
    });

    it('Deve remover produto direto na página de produtos (botão "Remove")', () => {
        // 1. Adiciona um produto
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_badge').should('have.text', '1');

        // 2. O botão muda de "Add to cart" para "Remove" na própria page de produtos
        cy.get('[data-test="remove-sauce-labs-backpack"]').click();

        // 3. Valida que o badge sumiu (carrinho vazio)
        cy.get('.shopping_cart_badge').should('not.exist');
    });

    it('Deve clicar em "Continue Shopping" e voltar para a listagem', () => {
        // 1. Adiciona um produto e vai para o carrinho
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_link').click();
        cy.url().should('include', '/cart.html');

        // 2. Clica no botão "Continue Shopping"
        cy.get('[data-test="continue-shopping"]').click();

        // 3. Valida que voltou para a página de produtos
        cy.url().should('include', '/inventory.html');
        cy.get('.title').should('have.text', 'Products');
    });

});
