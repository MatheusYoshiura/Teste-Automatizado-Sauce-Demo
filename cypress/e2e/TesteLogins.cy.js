describe('Funcionalidade de Login', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve fazer login com sucesso usando credenciais válidas', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('.title').should('have.text', 'Products');
  });

  it('Deve exibir erro ao fazer login com credenciais inválidas', () => {
    cy.get('[data-test="username"]').type('error_user');
    cy.get('[data-test="password"]').type('error_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

});