describe('Task 1 - Navigation', () => {
  const signIn = () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
  };

  beforeEach(() => {
    cy.visit('/');
    signIn();
  });

  it('opens the cart from the inventory page', () => {
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });

  it('visits the inventory and cart pages in sequence', () => {
    cy.get('.title').should('have.text', 'Products');

    cy.visit('/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
    cy.url().should('include', '/cart.html');
  });
});
