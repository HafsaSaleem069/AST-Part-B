describe('Task 1 - Form', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('submits the login form and displays the resulting product page', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('.title').should('have.text', 'Products');
    cy.url().should('include', '/inventory.html');
  });
});
