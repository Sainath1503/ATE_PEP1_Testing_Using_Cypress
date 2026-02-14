import { is } from "cypress/types/bluebird";


class TestCase2
{
    

   radioButtonFormsPage()
{

  const radioButtonField=cy.get('nb-radio-group');
  radioButtonField.within(() => {
    const buttonRadio=cy.get('input');
    buttonRadio.its('length').then(($button) => {
           cy.log('Number of Radio buttons found:', $button);
           assert($button == 3, $button+' radio buttons are present');   
    })
    
  })


}


radioButtonOptionClick(value: any)
{
  const radioButtonField=cy.get('nb-radio-group');
  radioButtonField.within(() =>{
    const buttonRadio=cy.get('input[type="radio"]');
    buttonRadio.then(($radioButtons) => {
      const singleRadioButton = $radioButtons;
      singleRadioButton.each((index, radio) => {
        if (index === value)
        {
          if(!radio.hasAttribute('disabled'))
          {
              
              
             const radioValue=cy.wrap(radio).click({ force: true });
             cy.log('Clicked on radio button at index: ' + index);   
              
          }
          else
          {
               cy.log('Disabled radio button option at index: ' + index);
          }
        }
      })
    })
  })

}

radioButtonAssertions(value: any)
{
  const radioButtonField=cy.get('nb-radio-group');
  radioButtonField.within(() =>{
    cy.get('input').eq(value).then(($radio) => {  
      const isChecked = $radio.prop('checked');
      const isDisabled = $radio.prop('disabled');
      cy.log("Radio Button Result Checked: "+isChecked+" Disabled: "+isDisabled);
      if(isDisabled===true){
        assert.isTrue(isDisabled, 'The radio button is disabled at index: '+value);
      }
      else
      {
        if(isChecked===true)
        {
          assert.isTrue(isChecked, 'The radio button is checked at index: '+value);
        }
        else
        {
          assert.isFalse(isChecked, 'The radio button is not checked at index: '+value);
        }
      }

        
    })
  })
}




}
export default TestCase2;