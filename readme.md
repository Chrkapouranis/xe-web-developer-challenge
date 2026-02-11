This repository contains my solution for the Web Developer Challenge.

The application allows users to create a property ad with a required area autocomplete field that consumes the provided autocomplete API. The selected placeId is submitted along with the form data and persisted in the database.

# Tech Stack
Backend
- Node.js
- Express
- Sequelize ORM
- SQLite
- Jest

Frontend
- React
- Typescript
- React testing library

## Getting started
1. Clone repo
2. Create .env files for both api and dashboard following instructions in each of the .env-example files
3. cd xe-web-developer-challenge
4. run -> npm run install-all
5. run -> npm run migrate
6. run -> npm run start-api
7. NEW TERMINAL, run -> npm run start-front

# Testing
Some basic tests are written for both front and back. If you want to test:
1. cd xe-api
2. npm test

and

1. cd xe-dashboard
2. npm test


# Notes
- The autocomplete request is triggered after 3 characters.
- API errors are handled gracefully.
- The selected placeId is required and stored in the database.
- SQLite is used for simplicity and easy local setup.
- Mobile friendly
- Caching for autocomplete less calls
- AdsList page for persisted data
- EditAd page to update entries