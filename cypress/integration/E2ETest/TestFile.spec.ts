import TestCase1 from './TestCase1';
import TestCase2 from './TestCase2';
import LaunchSite from './LauchSite';
import TestCase3 from './TestCase3';
import LayoutInteraction from './LayoutInteraction';

describe('ATE Phase 1 Project', () => {
  const launchSite = new LaunchSite();
  const layoutInteraction = new LayoutInteraction();
  it('Test Case 1: Sign In Button and Forms', () => {
    
    
    launchSite.visit('Forms');
    layoutInteraction.layoutInteraction('Form Layouts');
    const testCase1 = new TestCase1();
    testCase1.signInButton();
    testCase1.EmailHorizontalForm('sai93@live.in')
    testCase1.PasswordHorizontalForm('sai@123')
    testCase1.checkBoxHorizontalForm();
    testCase1.NameSignINButtonFormPage();




  })

  it('Test Case 2: Radio Button Forms', () => {
    launchSite.visit('Forms');
    layoutInteraction.layoutInteraction('Form Layouts');
    const testCase2 = new TestCase2();
    testCase2.radioButtonFormsPage()
    testCase2.radioButtonOptionClick(0)
    testCase2.radioButtonOptionClick(1)
    cy.wait(2000);
    testCase2.radioButtonAssertions(0)
    testCase2.radioButtonAssertions(2)


  })

  it('Test Case 3: CheckBoxes', () => {
    launchSite.visit('Modal & Overlays');
    layoutInteraction.layoutInteraction('Toastr');
    const testCase3 = new TestCase3();
    cy.wait(1000);
    testCase3.checkBoxAllClick();
    testCase3.checkBoxSecondClick();

  })


  
  
})
