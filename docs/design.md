# Design

## User Stories
- As a user, I can create a community
- As a user, I can see all communities
- As a user, I can search communities by name

## Roles
- User: create and view communities
- Admin: manage all communities

## Entities
Community:
- id: string
- name: string
- description: string
- type: string
- createdAt: Date

## API
| Method | Route | Description |
| --- | --- | --- |
| POST | /api/communities | Create community |
| GET | /api/communities | List communities |
| GET | /api/communities?search= | Search communities |
