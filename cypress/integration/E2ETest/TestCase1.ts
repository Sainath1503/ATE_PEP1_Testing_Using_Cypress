import { Assertion } from "chai";

class FormsPage
{
   

   
   signInButton() {
    const buttonField=cy.get('[data-cy="signInButton"]');
    buttonField.its('length').should('eq', 2);
   }
   EmailHorizontalForm(value: any) {
    cy.get('nb-card-header').contains('Horizontal form').scrollIntoView;
    const emailField=cy.get('input[id="inputEmail3"]');
    emailField.scrollIntoView();
    emailField.clear()
    emailField.type(value);
    emailField.wait(1000);

    return this;

   }
   PasswordHorizontalForm(value: any) {
   cy.get('nb-card-header').contains('Horizontal form').scrollIntoView;
   const passwordField=cy.get('input[id="inputPassword3"]')
   passwordField.scrollIntoView();
   passwordField.clear();
   passwordField.type(value);
   passwordField.wait(1000);
   return this;
  }
  checkBoxHorizontalForm() {
  const checkBoxField=cy.get('.custom-checkbox').eq(2);
  checkBoxField.scrollIntoView();
  checkBoxField.click();
  checkBoxField.wait(1000);
  return this;
  }

  NameSignINButtonFormPage() {
  const signInButton=cy.get('nb-card-body');
    signInButton.within(() => {
    cy.get('button').its('length').then(($button) => { 
           cy.log('Number of buttons found:', $button);   
    })})
  signInButton.within(() => {
    const button=cy.get('button[name]')
    button.invoke('attr', 'name').then((name) => {
       assert.equal(name, 'Sign in', 'The button has the correct name attribute');
    })
  })
}



}
export default FormsPage;