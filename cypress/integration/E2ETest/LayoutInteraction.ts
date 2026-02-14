class LayoutInteraction {

    layoutInteraction(value: any)
   {
    cy.get('span').contains(value).click();
    cy.wait(1000);
    cy.get('g[data-name="menu-2"]').click();
   }

}
export default LayoutInteraction;