describe('Task 1 - Login', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('logs in with valid credentials', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('.title').should('have.text', 'Products');
    cy.url().should('include', '/inventory.html');
    cy.screenshot('task1-login-success');
  });

  it('shows an error for an incorrect password', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('incorrect');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible');
  });

  it('shows validation when both fields are empty', () => {
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible');
  });
});
