# Women Support and Awareness Portal (MERN)

A full-stack web app where anyone can browse and search information about women's rights, government schemes, helplines and support organizations, and an admin can log in to add, edit and delete that information.

**Live app:** `<add your deployed frontend link>`
**API:** `<add your deployed backend link>`
**GitHub:** `<add repo link>`

## Features
**Visitor (no login):** home page with 4 category links, resources list grouped/filtered by category, search by title, full resource details.
**Admin (login):** login/logout (JWT), dashboard table of all resources, add / edit / delete with form validation. Admin pages are protected.

## Technologies
React (Vite), React Router, Fetch API, Node.js, Express, MongoDB Atlas, Mongoose, bcryptjs, JSON Web Token, dotenv, cors.

## Folder structure
```
client/   React frontend
server/   Express + MongoDB backend
```

## Setup steps
1. Clone the repo and open it in VS Code.
2. **Server**
   ```bash
   cd server
   npm install
   cp .env.example .env     # fill in your own values
   npm run seed             # creates admin + 8 sample resources
   npm run dev
   ```
3. **Client** (new terminal)
   ```bash
   cd client
   npm install
   cp .env.example .env
   npm run dev
   ```
4. Open http://localhost:5173

## Environment variable names (no real values)
| File | Variable |
|------|----------|
| server/.env | `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` |
| client/.env | `VITE_API_URL` |

## API endpoints
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| POST | /api/auth/login | Public | Admin login, returns JWT |
| GET | /api/resources?search=&category= | Public | Get all (search/filter) |
| GET | /api/resources/:id | Public | Get one |
| POST | /api/resources | Admin | Add |
| PUT | /api/resources/:id | Admin | Update |
| DELETE | /api/resources/:id | Admin | Delete |

Protected routes need the header `Authorization: Bearer <token>`.

## Test admin login
Email: `<the ADMIN_EMAIL you used in .env>`  Password: `<the ADMIN_PASSWORD you used>`
(Use a throwaway password for the demo admin, never a real one.)

## Deployment
- Database: MongoDB Atlas (allow network access 0.0.0.0/0 for the free tier demo).
- Backend: Render (root `server`, build `npm install`, start `npm start`, add env variables).
- Frontend: Netlify or Vercel (root `client`, build `npm run build`, publish `dist`, set `VITE_API_URL` to the Render URL + `/api`). Set `CLIENT_URL` on the backend to the frontend URL.

## Screenshots
Add 4-6 images in a `screenshots/` folder: Home, Resources List, Resource Details, Admin Dashboard, Add Resource.

## Data accuracy note
Helpline numbers, scheme details and organization names were checked against official websites (wcd.nic.in, ncw.nic.in, 112.gov.in, indiapost.gov.in, labour.gov.in, sewa.org). Details can change, so always verify before relying on them.

## AI usage
See [AI_PROMPTS.md](AI_PROMPTS.md).
