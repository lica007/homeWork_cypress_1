// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
Cypress.Commands.add("login", (email, password) => {
  cy.contains("Log in").click();
  cy.get("#mail").type(email);
  cy.get("#pass").type(password);
  cy.contains("Submit").click();
});

Cypress.Commands.add("loginWithoutPassword", (email) => {
  cy.contains("Log in").click();
  cy.get("#mail").type(email);
  cy.contains("Submit").click();
});

Cypress.Commands.add("clickRandomBookLink", () => {
  cy.get('[href^="book/"]').then(($links) => {
    const linkCount = $links.length;

    if (linkCount === 0) {
      throw new Error("Не найдено ни одной ссылки на книгу");
    }

    const randomIndex = Math.floor(Math.random() * linkCount);
    const randomLink = $links[randomIndex];

    cy.log(
      `Выбрана ссылка ${randomIndex + 1} из ${linkCount}: ${randomLink.href}`,
    );
    cy.wrap(randomLink).click();
  });
});

Cypress.Commands.add('clickRandomDeleteBook', () => {
  cy.get('[href^="book/"]').then(($items) => {
    const initialCount = $items.length;
    if (initialCount === 0) {
      throw new Error('Не найдено ни одной книги в избранном');
    }

    cy.wrap(initialCount, { log: false }).as('initialCount');

    cy.contains("Delete from favorite").then(($buttons) => {
      const btnCount = $buttons.length;
      if (btnCount === 0) {
        throw new Error('Не найдено ни одной кнопки "Delete from favorite"');
      }

      const randomIndex = Math.floor(Math.random() * btnCount);
      cy.wrap($buttons.eq(randomIndex)).click();
    });
  });
});

Cypress.Commands.add('checkBookDeleted', () => {
  cy.get('@initialCount').then((initialCount) => {
    cy.get('[href^="book/"]').should('have.length', Number(initialCount) - 1);
  });
});

Cypress.Commands.add('addRandomBookToFavorites', () => {
  cy.get('[href^="book/"]').then($cards => {
    const count = $cards.length;
    if (count === 0) {
      throw new Error('На главной нет ни одной книги');
    }

    const randomIndex = Math.floor(Math.random() * count);
    const $card = $cards.eq(randomIndex);

    const title = $card.find('.card-title').text().trim();
    if (!title) {
      throw new Error('Не удалось получить название книги');
    }

    cy.wrap(title, { log: false }).as('favoriteBookTitle');
    cy.wrap($card).contains('Add to favorite').click();
  });
});

Cypress.Commands.add('checkBookInFavorites', () => {
  cy.get('@favoriteBookTitle').then((title) => {
    cy.get('a[href^="book/"]').contains('.card-title', title).should('exist');
  });
});

Cypress.Commands.add('checkFavoriteButtonToggled', () => {
  cy.get('@favoriteBookTitle').then((title) => {
    cy.contains('a[href^="book/"] .card-title', title)
      .closest('a[href^="book/"]')
      .contains('Delete from favorite'); 
  });
});
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
