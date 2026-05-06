Feature: Login feature


Scenario: User can visit Saucedemo.com and see the correct title

Given I navigate to "https://www.saucedemo.com/"
When I perform login with username "standard_user" password "secret_sauce"
Then the page title should be "Swag Labs"