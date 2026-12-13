# Job Tracker

I kept losing track of which companies I'd applied to and where each application stood, so I built this: a small full-stack app where you log every application, update its status as things move, and see your progress at a glance.

Built with the MERN stack for the Frigga Cloud Software Developer Intern assessment.

## What it does
- Add, view, edit and delete job applications (company, role, status, date applied, notes)
- Four statuses: Applied, Interviewing, Offer, Rejected
- Search by company name and filter by status
- A dashboard with live counts per status and your most recent applications
- Server-side validation with clear JSON errors (400 for bad input, 404 when something isn't found)

## Built with
MongoDB, Express.js, React (Vite), Node.js and Mongoose.

## How it's structured
The React app in `Client` talks to a REST API in `Server`, which saves data in MongoDB through Mongoose.

- `Server/models`: the Application schema and its validation rules
- `Server/controllers`: the logic for each endpoint
- `Server/routes`: routes mounted at `/api/applications`
- `Client/src/services/api.js`: all API calls in one place
- `Client/src/pages` and `components`: the dashboard, list, form and shared pieces

API endpoints:
- `GET /api/applications` (optional `?status=` and `?company=`)
- `GET /api/applications/stats`
- `GET /api/applications/:id`
- `POST /api/applications`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`

## Setup
You need Node.js 22+ and MongoDB running locally.

1. Clone the repo.
2. Backend: run `cd Server`, then `npm install`, then create `Server/.env` with:
   ```
   MONGO_URI=mongodb://localhost:27017/JobTracker
   PORT=5000
   ```
3. Frontend: run `cd Client`, then `npm install`.

## Running it
- Backend: `cd Server` then `npm run dev`. It runs on http://localhost:5000
- Frontend: `cd Client` then `npm run dev`. Open http://localhost:5173

## Screenshots
![Dashboard](screenshots/dashboard.png)
![Applications](screenshots/applications.png)
![Add a job](screenshots/add-job.png)

## How I used Code0
I used Code0 with free models and agents for the build. I read every plan and diff before approving anything, and I tested the results myself instead of trusting them.

1. **CRUD API.** I asked Code0 to generate the controller, routes and model. Reading the output, I caught several problems: the first plan used the wrong fields (title instead of role, dateApplied and notes), the model was exported with `new mongoose.Model()` instead of `mongoose.model()`, createdAt/updatedAt were defined by hand even though `timestamps: true` already adds them, and `server.js` had a syntax error with the error middleware placed before the routes. I had these fixed, then tested every endpoint in Postman: create, list, filter, search, get, update, delete, stats, plus the 400 and 404 cases.
2. **Frontend structure.** I had Code0 scaffold the React components, pages and API service against my existing endpoints. I checked it against my backend routes and ran lint and build.
3. **UI redesign.** I used Code0 to apply a navy and teal design with responsive navigation. I then opened the app and confirmed the dashboard and list show real data from MongoDB.

I also used a general AI chat assistant for setup help, such as the Node and Vite install error and the MongoDB database name case conflict.

## Known limitations
- No login; it's a single-user app
- Hash-based routing instead of React Router
- The company search doesn't escape regex special characters yet
- Endpoints were tested manually in Postman and the browser