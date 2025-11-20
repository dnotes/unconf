Feature: Conferences
	As a logged-in user
	I want to see upcoming conferences
	So that I can browse available conferences

	Scenario: Viewing upcoming conferences on the front page
		Given I am logged in
		When I visit "/"
		Then I should see "Upcoming conferences"

	