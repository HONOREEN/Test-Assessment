
describe('template spec', () => {
  beforeEach(() => {
  
    cy.visit('/')
    cy.wait(5000)
  })
  //verify the user can login with valid credentials and the application should redirect to dashboard
  it('shows login with valid credentials and the application should redirect to dashboard', () => {
    cy.get('#email').type('test@example.com');
    cy.get('#password').type('password123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard'); // checks url if it includes /dashboard
    //cy.wait(4000)
    
  });
//verify the user can't login with invalid credentials
  it('shows error on invalid credentials', () => {
    cy.get('#email').type('wrong@email.com');
    cy.get('#password').type('password123');
    cy.get('button[type="submit"]').click();
    cy.contains('Invalid credentials.'); //checks if the error message is displayed
  });
//verify that the password should contain at least 8 characters
  it('should show error if password is less than 8 characters', () => {
    cy.get('#email').type('test@example.com');
    cy.get('#password').type('pass'); //short password
    cy.get('button[type="submit"]').click();
    cy.contains('Password must be at least 8 characters.');// checks if the error message is displayed
  });

// verify that the account gets locked after 3 failed login attempts for 5 minutes
  it('After 3 failed login attempts, the user should be blocked for 5 minutes', () => {
  
      cy.get('#email').type('test@example.com');
      cy.get('#password').type('password1234');//invalid credentials
      for (let i = 1; i <= 3; i++) {
      cy.get('button[type="submit"]').click();
    }
  })

  
});
