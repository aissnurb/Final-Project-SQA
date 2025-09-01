import PasswordReset from "../pages/PasswordReset";
import DataLogin from "../fixtures/DataLogin.json"

describe('Reset Password test', () => {
    beforeEach(() => {
        cy.clearCookies();
        cy.clearLocalStorage();
        PasswordReset.openFromLogin();
    });

    it('Verify password reset page element', () => {
        PasswordReset.verifyPageTitle();
        PasswordReset.verifyUsernameField();
        PasswordReset.verifyUsernameField();
        PasswordReset.verifyResetButton();
        PasswordReset.verifyCancelButton();
    });

    it('Reset password with blank username field', () =>{
        PasswordReset.resetButton();
        PasswordReset.verifyUsernameRequiredError();
    });

    it('Reset password with valid username', () => {
        PasswordReset.inputUsername('DataLogin.validUser');
        cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('resetPassword');
        PasswordReset.resetButton();

        cy.wait('@resetPassword');
        PasswordReset.verifyResetPasswordSuccess;
    
    });

    it('Verify cancel button success', () => {
        PasswordReset.cancelButton();
        cy.url().should('include', 'auth/login')
    });
});