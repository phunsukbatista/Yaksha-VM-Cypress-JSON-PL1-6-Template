class AdminPage {


  elements = {
    adminTab: () => cy.contains('', ''),
    // Test Case 5 & 6
    moreButton: () => cy.get('').contains(''),
    corporateBrandingLink: () => cy.get('').contains(''),
    primaryColourTab: () => cy.get('').should('', ''),
    publishButton: () => cy.get('').contains(''),
    colourPicker: () => cy.get('').eq(0).should(''),

    // Test Case 7
    configurationLink: () => cy.get('').contains(''),
    languageSaveButton: () => cy.get('').contains(''),
    
  }


  // Test Case 5
  changePrimaryColour(primaryColour) {
  }

  // Test Case 6
  uploadImageGt1Mb(imageFile) {
  }

  // Test Case 7
  languageChangeFunctionality() {
  } 
 
}

export default AdminPage;
