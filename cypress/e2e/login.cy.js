import LoginPage from "../pages/LoginPage";
import DataLogin from "../fixtures/DataLogin.json"

describe('OrangeHRM Login Feature Test', () =>{
  
  it('login with correct data', () =>{
    cy.intercept('POST', '**/auth/validate').as('loginRequest')

    LoginPage.visit()
    LoginPage.typeUsernameInput(DataLogin.validUser)
    LoginPage.typePasswordInput(DataLogin.validPw)
    LoginPage.clickLogin()

    cy.wait('@loginRequest').its('response.statusCode').should('eq', 302)
    LoginPage.shouldSeeDashboard()
  })

  it('login with correct username and incorrect password', () =>{
    cy.intercept('POST', '**/auth/validate').as('loginRequest')

    LoginPage.visit()
    LoginPage.typeUsernameInput(DataLogin.validUser)
    LoginPage.typePasswordInput(DataLogin.invalidPw)
    LoginPage.clickLogin()

    cy.wait('@loginRequest').its('response.statusCode').should('eq', 302)
    LoginPage.shouldSeeAlert()
  })

  it('login with incorrect username and correct password', () =>{
    cy.intercept('POST', '**/auth/validate').as('loginRequest')

    LoginPage.visit()
    LoginPage.typeUsernameInput(DataLogin.invalidUser)
    LoginPage.typePasswordInput(DataLogin.validPw)
    LoginPage.clickLogin()

    cy.wait('@loginRequest').its('response.statusCode').should('eq', 302)
    LoginPage.shouldSeeAlert()
  })

  it('login with both username and password are incorrect', () =>{
    cy.intercept('POST', '**/auth/validate').as('loginRequest')

    LoginPage.visit()
    LoginPage.typeUsernameInput(DataLogin.invalidUser)
    LoginPage.typePasswordInput(DataLogin.invalidPw)
    LoginPage.clickLogin()

    cy.wait('@loginRequest').its('response.statusCode').should('eq', 302)
    LoginPage.shouldSeeAlert()
  })

  it('login with blank username, correct password', () =>{
    LoginPage.visit()
    LoginPage.typePasswordInput(DataLogin.validPw)
    LoginPage.clickLogin()
    LoginPage.shouldSeeBlankUsernameError()
  })

  it('login with correct username, blank password', () =>{
    LoginPage.visit()
    LoginPage.typeUsernameInput(DataLogin.validUser)
    LoginPage.clickLogin()
    LoginPage.shouldSeeBlankPasswordError()
  })

  it('login with blank username, blank password', () =>{
    LoginPage.visit()
    LoginPage.clickLogin()
    LoginPage.shouldSeeBlankPasswordError()
    LoginPage.shouldSeeBlankUsernameError()
  })

  it('verify "Forgot your password?" link navigation', () => {

    cy.intercept('GET', '**/requestPasswordResetCode*').as('forgotPasswordPage')
    LoginPage.visit()

    LoginPage.clickForgotPw()
    cy.wait('@forgotPasswordPage').its('response.statusCode').should('eq', 200)

    LoginPage.shouldSeeResetPasswordPage()
  })

  it('check login case sensitivity: username in lowercase with correct password', () => {
    LoginPage.visit()

    cy.intercept('POST', '**/auth/validate').as('loginRequest')

    LoginPage.typeUsernameInput('admin') // salah karena harusnya 'Admin'
    LoginPage.typePasswordInput('admin123')
    LoginPage.clickLogin()

    cy.wait('@loginRequest').then((interception) => {
    cy.log('Response status:', interception.response.statusCode)
    cy.log('Response body:', JSON.stringify(interception.response.body))

    expect(interception.response.statusCode).to.be.oneOf([302, 401, 403])

    LoginPage.shouldSeeDashboard()
  })



})

})