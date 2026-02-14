class TestCase3
{
    
   checkBoxAllClick()
   {
    const checkBoxField=cy.get('input[type="checkbox"]');
    checkBoxField.then(($checkboxes) => {
      const singleCheckBox = $checkboxes;
      
      singleCheckBox.each((index, checkbox) => {
        const checkBoxElement = cy.wrap(checkbox);
        
        checkBoxElement.parent().parent().invoke('attr','ng-reflect-model').then((value) => {
          cy.log('Checkbox at index ' + index + ' has value: ' + value);
          const checkBoxElement=cy.wrap(checkbox);
          if(value === 'false')
          {
            checkBoxElement.check({ force: true });
          }
          else{
            checkBoxElement.uncheck({ force: true });

          }

        }) 
        
        cy.log('Clicked on checkbox at index: ' + index);
      })
    })                   

   }
  checkBoxSecondClick()
  {
    const checkBoxField=cy.get('input[type="checkbox"]');
    checkBoxField.then(($checkboxes) => {
      const singleCheckBox = $checkboxes;
      singleCheckBox.each((index, checkbox) => {
        const checkBoxElement = cy.wrap(checkbox);
        if(index === 1)
        {
          checkBoxElement.click({ force: true });
        }
      })
    })
  } 
}
export default TestCase3;   