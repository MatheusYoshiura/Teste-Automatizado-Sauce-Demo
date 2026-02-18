describe('Validação da Tela de Checkout Overview', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        // Adiciona 2 produtos conhecidos para calcular os valores
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();   // $29.99
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click(); // $9.99

        // Vai para o carrinho e avança para o checkout
        cy.get('.shopping_cart_link').click();
        cy.get('[data-test="checkout"]').click();

        // Preenche os dados e avança para o Overview
        cy.get('[data-test="firstName"]').type('Matheus');
        cy.get('[data-test="lastName"]').type('Silva');
        cy.get('[data-test="postalCode"]').type('12345');
        cy.get('[data-test="continue"]').click();
    });

    it('Deve exibir o subtotal correto na tela de Overview', () => {
        // Subtotal esperado: $29.99 + $9.99 = $39.98
        cy.get('.summary_subtotal_label').should('contain', '$39.98');
    });

    it('Deve exibir a taxa (tax) na tela de Overview', () => {
        // A taxa é calculada pelo site (8% do subtotal)
        // $39.98 * 0.08 = $3.20 (arredondado)
        cy.get('.summary_tax_label').should('contain', '$3.20');
    });

    it('Deve exibir o total correto (subtotal + taxa)', () => {
        // Total esperado: $39.98 + $3.20 = $43.18
        cy.get('.summary_total_label').should('contain', '$43.18');
    });

    it('Deve cancelar a compra clicando no botão Cancel', () => {
        // 1. Clica no botão Cancel
        cy.get('[data-test="cancel"]').click();

        // 2. Valida que voltou para a página de produtos
        cy.url().should('include', '/inventory.html');
        cy.get('.title').should('have.text', 'Products');
    });

});
