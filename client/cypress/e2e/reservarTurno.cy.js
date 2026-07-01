describe('Reserva de turno', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('#usuario').type('fede');
    cy.get('#contrasena').type('12345');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });

  it('debería navegar al buscador de turnos desde el dashboard', () => {
    cy.get('a[href="/turnos"]').first().click();
    cy.url().should('include', '/turnos');
    cy.get('h1').should('contain', 'Buscar Turnos');
  });

  it('debería mostrar turnos disponibles el martes 7 de julio', () => {
    cy.visit('/turnos');
    cy.wait(2000);

    for (let i = 0; i < 6; i++) {
      cy.get('button[aria-label="Ir al día siguiente"]').click();
      cy.wait(500);
    }

    cy.wait(2000);
    cy.get('article[class*="turnoCard"]').should('have.length.greaterThan', 0);
    cy.get('article[class*="turnoCard"]').first().should('contain', 'Dr. Bruno');
  });

  it('debería preseleccionar un turno y verlo en el carrito', () => {
    cy.visit('/turnos');
    cy.wait(2000);

    for (let i = 0; i < 6; i++) {
      cy.get('button[aria-label="Ir al día siguiente"]').click();
      cy.wait(500);
    }

    cy.wait(2000);

    cy.get('article[class*="turnoCard"]').first().within(() => {
      cy.get('button[aria-label*="Preseleccionar"]').click();
    });

    // Navegar al carrito sin cy.visit()
    cy.get('a[href="/carrito"]').click();
    cy.get('article[class*="itemCard"]').should('have.length.greaterThan', 0);
    cy.get('article[class*="itemCard"]').first().should('contain', 'Dr. Bruno');
  });

  it('debería reservar un turno desde el carrito', () => {
    cy.visit('/turnos');
    cy.wait(2000);

    for (let i = 0; i < 6; i++) {
      cy.get('button[aria-label="Ir al día siguiente"]').click();
      cy.wait(500);
    }

    cy.wait(2000);

    cy.get('article[class*="turnoCard"]').first().within(() => {
      cy.get('button[aria-label*="Preseleccionar"]').click();
    });

    // Navegar al carrito sin cy.visit()
    cy.get('a[href="/carrito"]').click();
    cy.get('button').contains('Reservar todos').click();

    cy.get('[role="alertdialog"]').within(() => {
      cy.get('button').contains('Confirmar').click();
    });

    cy.wait(3000);
    cy.get('h1').should('contain', 'Reserva completada');
  });
});