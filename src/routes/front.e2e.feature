Feature: Front page
	As a user
	I want to see the front page
	So that I can verify the application works

	Scenario: Viewing the front page
		Given I visit "/"
		Then I should see "Welcome to SvelteKit"
