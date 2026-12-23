describe('Task 2 - Assertions, aliases, and custom commands', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('asserts that the login button is visible', () => {
    cy.get('[data-test="login-button"]').should('be.visible');
  });

  it('asserts the login logo text', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs');
  });

  it('asserts the username input placeholder attribute', () => {
    cy.get('[data-test="username"]').should('have.attr', 'placeholder', 'Username');
  });

  it('asserts the cart badge is absent before adding a product', () => {
    cy.login();
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('uses an alias to add a product to the cart', () => {
    cy.login();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('addBackpack');
    cy.get('@addBackpack').click();
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  it('uses the reusable login command', () => {
    cy.login();

    cy.get('.title').should('have.text', 'Products');
    cy.url().should('include', '/inventory.html');
  });
});
