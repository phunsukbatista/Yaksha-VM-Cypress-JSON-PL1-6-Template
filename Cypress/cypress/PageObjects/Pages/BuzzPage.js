class BuzzPage{
    elements = {
        buzzTab: () => cy.contains('', ''),

        // Test Case 1: Verify "Delete Post" Functionality
        moreOptionsButton: () => cy.get('').parents(''),
        deletePostOption: () => cy.contains('', ''),
        confirmDeleteBtn: () => cy.get('').contains(''),
    }

    deletePostCheck() {
    }

}

export default BuzzPage;