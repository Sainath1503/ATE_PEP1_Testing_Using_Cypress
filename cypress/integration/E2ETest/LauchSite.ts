class LaunchSite
{
    visit(value: any)
   {
    cy.visit('http://localhost:4200/pages');
        cy.get('span').then(($span) => {

      if ($span.find('.menu-title').length > 0) {
    
    cy.get('span').contains(value).click();
    cy.wait(2000);
    
  } else {
    
    cy.get('g[data-name="menu-2"]').click();
    cy.wait(2000);
    cy.get('span').contains(value).click();
    cy.wait(1000);


  }

  })
   }
}
export default LaunchSite;