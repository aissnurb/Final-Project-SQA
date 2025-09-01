class PasswordReset{
    
    openFromLogin() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('.orangehrm-login-forgot').click()
    }

    getUsernameField() {
        return cy.get('[name="username"]');
    }

    getCancelButton() {
        return cy.get('.oxd-button--ghost');
    }

    getResetButton() {
        return cy.get('.oxd-button--secondary');
    }

    verifyPageTitle() {
        cy.get('.oxd-text--h6').should('contain', 'Reset Password');
    }

    verifyUsernameField(){
        this.getUsernameField().should('be.visible');

    }

    verifyCancelButton() {
        this.getCancelButton().should('be.visible');
    }

    verifyResetButton() {
        this.getResetButton().should('be.visible')
    }

     inputUsername(username){
        this.getUsernameField().clear().type(username);
    }

    verifyUsernameRequiredError(){
        cy.get('.oxd-input-group > .oxd-text');
    }

    resetButton(){
        this.getResetButton().click();
    }

    cancelButton(){
        this.getCancelButton().click();
    }

    verifyResetPasswordSuccess(){
        cy.get('.oxd-text--h6').should('contain', 'Reset Password link sent successfully');
        cy.url().should('include', '/auth/sendPasswordReset');
    }
};

export default new PasswordReset()





