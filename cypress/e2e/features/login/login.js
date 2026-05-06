import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('I navigate to {string}', (url) => {
  cy.visit(url);
});

When('I perform login with username {string} password {string}', (username, password) => {
  cy.get('[data-test="username"]').type(username);
  cy.get('[data-test="password"]').type(password);
  cy.get('[data-test="login-button"]').click();
});

Then('the page title should be {string}', (expectedTitle) => {
  cy.title().should('eq', expectedTitle);
});     