class ProfilePage {

  elements = {
    myInfoTab: () => cy.contains('', ''),

    // Test Case 9: Verify My info Download Functionality
    profileDownloadButton: () => cy.get('').should('').eq(0),

    // Test Case 10
    firstName: () => cy.get('').eq(0),
    middleName: () => cy.get(''),
    lastName: () => cy.get('')

  };

  // Test Case 9 
  myInfoPageDownloadFunctionality() {
  }
 
  // Test Case 10
  userProfileUpdateFunction() {
  }

}

export default ProfilePage;
