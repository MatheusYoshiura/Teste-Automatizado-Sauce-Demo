describe('Cenários Extras de Login', () => {

    beforeEach(() => {
        cy.visit('/');
    });

    it('Deve bloquear login com usuário locked_out_user', () => {
        cy.get('[data-test="username"]').type('locked_out_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        // Valida a mensagem de erro de usuário bloqueado
        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Epic sadface: Sorry, this user has been locked out.');
    });

    it('Deve mostrar erro ao tentar login com campos vazios', () => {
        cy.get('[data-test="login-button"]').click();

        // Valida a mensagem de erro de campo obrigatório
        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Epic sadface: Username is required');
    });

    it('Deve fazer login com performance_glitch_user (mesmo sendo lento)', () => {
        cy.get('[data-test="username"]').type('performance_glitch_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        // Esse usuário demora mais para logar, mas deve funcionar
        // Aumenta o timeout para garantir que não falhe por lentidão
        cy.get('.title', { timeout: 10000 }).should('have.text', 'Products');
    });

});
