describe('Funcionalidade de Compra', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve comprar um produto com sucesso (fluxo completo)', () => {
        // 1. Adiciona o produto ao carrinho
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_badge').should('have.text', '1');

        // 2. Vai para o carrinho
        cy.get('.shopping_cart_link').click();

        // 3. Avança para o checkout
        cy.get('[data-test="checkout"]').click();

        // 4. Preenche os dados pessoais
        cy.get('[data-test="firstName"]').type('John');
        cy.get('[data-test="lastName"]').type('Doe');
        cy.get('[data-test="postalCode"]').type('12345');
        cy.get('[data-test="continue"]').click();

        // 5. Finaliza a compra
        cy.get('[data-test="finish"]').click();

        // 6. Valida a mensagem de sucesso
        cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
    });

});