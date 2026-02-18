describe('Validação de Formulário do Checkout', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        // Adiciona um item para garantir que podemos ir ao checkout
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();
    });

    it('Deve mostrar erro ao tentar continuar sem Nome', () => {
        cy.get('[data-test="continue"]').click();
        cy.get('[data-test="error"]').should('have.text', 'Error: First Name is required');
    });

    it('Deve mostrar erro ao tentar continuar sem Sobrenome', () => {
        cy.get('[data-test="firstName"]').type('Matheus');
        cy.get('[data-test="continue"]').click();
        cy.get('[data-test="error"]').should('have.text', 'Error: Last Name is required');
    });

    it('Deve mostrar erro ao tentar continuar sem CEP', () => {
        cy.get('[data-test="firstName"]').type('Matheus');
        cy.get('[data-test="lastName"]').type('Silva');
        cy.get('[data-test="continue"]').click();
        cy.get('[data-test="error"]').should('have.text', 'Error: Postal Code is required');
    });

    it('Deve permitir continuar com todos os campos preenchidos', () => {
        cy.get('[data-test="firstName"]').type('Matheus');
        cy.get('[data-test="lastName"]').type('Silva');
        cy.get('[data-test="postalCode"]').type('12345');
        cy.get('[data-test="continue"]').click();

        // Verifica que fomos para a tela de Overview
        cy.url().should('include', '/checkout-step-two.html');
        cy.get('.title').should('have.text', 'Checkout: Overview');
    });

});
