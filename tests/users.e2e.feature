Feature: Users

    As a user
    I need to be able to edit my account
    So that I can keep my information up to date
    
    Scenario: Logging out
        Given I am logged in
        When I go to "/user"
        Then I should see "You are signed in"

    Scenario: Logging out
        Given I am logged in
        When I go to "/user"
        And I click "Sign out"
        Then I should see an "Email address" input