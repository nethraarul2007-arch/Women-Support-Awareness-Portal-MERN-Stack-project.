# AI Tools Used and How the Output Was Checked

> Replace the "what I changed" notes with what YOU actually changed. Edit these to be true for your own work.

| # | Task | Prompt used | What I changed / corrected |
|---|------|-------------|----------------------------|
| 1 | Code generation | "Create Mongoose schemas for an Admin (name, email, password, role) and a Resource (title, category enum, description min 20 chars, contact number, website link, date added) with validation messages." | Restricted category to the 4 allowed values and made the URL check allow an empty value. |
| 2 | Code generation | "Write Express routes for admin login with bcrypt and JWT, and a middleware that protects add/edit/delete resource routes." | Added a role check and a clear 401 message for missing or expired tokens. |
| 3 | Debugging | "My React fetch to the Express API fails with a CORS error. Here is my server.js and error message. Explain the cause and fix." | Set the allowed origin from `CLIENT_URL` in .env instead of allowing everything. |
| 4 | Documentation | "Write a README for a MERN app with features, setup steps, env variable names and API endpoint table." | Added deployment steps, removed generic text, filled in my real links. |
| 5 | Fact checking | "Give me helpline numbers and government schemes for women in India." | Treated this only as a starting list. Verified each number and scheme on the official websites and removed anything I could not confirm. |

## How I checked the AI's output
- Ran every endpoint in Postman (valid and invalid inputs, with and without token).
- Read each generated line and removed code I did not understand.
- Tested validation and protected routes in the browser.
- Confirmed all phone numbers, scheme names and organization details on official government/organization websites.
