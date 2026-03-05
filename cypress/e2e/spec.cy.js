describe("login spec", () => {
  it("Successful authorization", () => {
    cy.visit("/");
    cy.login("test@test.com", "test");
    cy.contains("Добро пожаловать test@test.com").should("be.visible");
  });
  it("Wrong login", () => {
    cy.visit("/");
    cy.login(" ", "test");
    cy.get("#mail")
      .then(($el) => $el[0].checkValidity())
      .should("be.false");
  });
  it("Empty password", () => {
    cy.visit("/");
    cy.loginWithoutPassword("test@test.com");
    cy.get("#pass")
      .then(($el) => $el[0].checkValidity())
      .should("be.false");
  });
});

describe("Working with books in favorites", () => {
  it("Delete a book from favorites", () => {
    cy.visit("/");
    cy.login("test@test.com", "test");
    cy.contains("Favorites").click();
    cy.clickRandomDeleteBook();
    cy.checkBookDeleted();
  });
  it("The book appears in favorites when it is added to the home page", () => {
    cy.visit("/");
    cy.login("test@test.com", "test");
    cy.addRandomBookToFavorites();
    cy.contains('Favorites').click();
    cy.checkBookInFavorites();
  });
  it("When adding a book to favorites, the button changes its state", () => {
    cy.visit("/");
    cy.login("test@test.com", "test");
    cy.addRandomBookToFavorites();
    cy.checkFavoriteButtonToggled();
  });
});