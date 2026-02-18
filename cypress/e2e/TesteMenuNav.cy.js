describe('Funcionalidade do Menu e Logout', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve realizar logout corretamento', () => {
        // 1. Abre o menu lateral
        cy.get('#react-burger-menu-btn').click();

        // 2. Aguarda o menu ser visível e clica em Logout
        // O menu tem uma animação, então é bom garantir que o item é visível ou clicável
        cy.get('#logout_sidebar_link').should('be.visible').click();

        // 3. Valida se voltou para a página de login
        cy.url().should('equal', 'https://www.saucedemo.com/');

        // 4. Valida se o botão de login está visível novamente
        cy.get('[data-test="login-button"]').should('be.visible');
    });

    it('Deve verificar se todos os itens do menu existem', () => {
        cy.get('#react-burger-menu-btn').click();

        cy.get('#inventory_sidebar_link').should('have.text', 'All Items');
        cy.get('#about_sidebar_link').should('have.text', 'About');
        cy.get('#logout_sidebar_link').should('have.text', 'Logout');
        cy.get('#reset_sidebar_link').should('have.text', 'Reset App State');
    });

});
