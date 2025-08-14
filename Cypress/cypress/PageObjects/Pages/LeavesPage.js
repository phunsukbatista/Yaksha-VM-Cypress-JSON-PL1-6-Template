class LeavesPage {
  elements = {
    leaveTab: () => cy.contains('', ''),

    // Test Case 8
    assignLeaveButton: () => cy.get('').contains(''),
    assignSubmitButton: () => cy.get('').contains(''),

  };


  // Test Case 8: Verify Required Field Error in Leaves Tab displays when required field is empty
  leaveAssignEmptyValueError() {
  }
}

export default LeavesPage;