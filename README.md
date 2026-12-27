# centralised-internship-management-portal
A secure Centralised Internship Management Portal for student applications, project allocation, progress tracking and certificate management.

## Backend setup
1. In MySQL (as root): `CREATE DATABASE internship_portal; USE internship_portal;`
   then run the statements in database/schema.sql.
2. Create a database user with only SELECT, INSERT, UPDATE, DELETE
   on internship_portal.*
3. `cd backend`, `npm install`, copy `.env.example` to `.env` and fill it in
   (use long random values for both secrets).
4. `npx nodemon src/server.js`

New accounts are students. Make staff in MySQL:
`UPDATE users SET role='coordinator' WHERE email='...';`

API reference: docs/API.md