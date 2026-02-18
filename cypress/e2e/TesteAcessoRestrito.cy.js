describe('Proteção de Rotas (Acesso sem Login)', () => {

    it('Não deve acessar a área de produtos após logout usando o botão voltar', () => {
        // 1. Faz login normalmente
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
        cy.get('.title').should('have.text', 'Products');

        // 2. Faz logout
        cy.get('#react-burger-menu-btn').click();
        cy.get('#logout_sidebar_link').should('be.visible').click();
        cy.url().should('include', 'saucedemo.com');

        // 3. Tenta voltar usando o botão "voltar" do navegador
        cy.go('back');

        // 4. Valida que o site mostra a mensagem de erro ao tentar acessar sem login
        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Epic sadface');
    });

    it('Não deve permitir acesso à página de produtos sem credenciais válidas', () => {
        // 1. Verifica que ao visitar a raiz, o botão de login está presente
        cy.visit('/');
        cy.get('[data-test="login-button"]').should('be.visible');

        // 2. Verifica que os elementos da área logada NÃO estão visíveis
        cy.get('.inventory_list').should('not.exist');
        cy.get('.shopping_cart_link').should('not.exist');
    });

});
