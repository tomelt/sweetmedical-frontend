describe('Login', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('debería iniciar sesión correctamente como médico', () => {
    cy.get('#usuario').type('bruno');
    cy.get('#contrasena').type('12345');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });

  it('debería mostrar error con credenciales incorrectas', () => {
    cy.get('#usuario').type('usuarioInvalido');
    cy.get('#contrasena').type('wrongpassword');
    cy.get('button[type="submit"]').click();
    cy.get('#login-error').should('be.visible');
  });

  it('debería mostrar error si los campos están vacíos', () => {
    cy.get('button[type="submit"]').click();
    cy.get('#login-error').should('be.visible').and('contain', 'completá todos los campos');
  });
});