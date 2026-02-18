describe('Funcionalidade de Detalhes do Produto', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve verificar as informações do produto Sauce Labs Backpack', () => {
        // 1. Clica no produto "Sauce Labs Backpack"
        cy.contains('Sauce Labs Backpack').click();

        // 2. Verifica se a URL mudou para a página de detalhes
        cy.url().should('include', '/inventory-item.html?id=4');

        // 3. Verifica o Título do produto
        cy.get('.inventory_details_name').should('have.text', 'Sauce Labs Backpack');

        // 4. Verifica a Descrição do produto
        cy.get('.inventory_details_desc').should('contain', 'carry.allTheThings() with the sleek, streamlined Sly Pack');

        // 5. Verifica o Preço
        cy.get('.inventory_details_price').should('have.text', '$29.99');

        // 6. Tenta voltar para a listagem usando o botão "Back to products"
        cy.get('[data-test="back-to-products"]').click();

        // 7. Garante que voltou para a home (inventory.html)
        cy.url().should('include', '/inventory.html');
    });

});
