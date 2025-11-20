### Data models

Conferences:
- id
- userId
- title
- short
- description

Profiles:
- id (linked to users.id)
- name

Sessions:
- id
- userId
- conferenceId
- type (talk|bof)
- title

Upvotes
- id
- userId
- sessionId