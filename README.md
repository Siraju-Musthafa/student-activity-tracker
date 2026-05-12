# Student Activity Tracker

A mini full-stack web application built using React and FastAPI where users can add student activities, view activity records, and see activity summaries.

---

## Tech Stack

### Frontend
- React
- Vite
- Axios
- Tailwind CSS
- React Hot Toast

### Backend
- FastAPI
- Python

---

## Features

### Backend
- Create student activities
- Fetch all activities
- Generate activity summary
- Delete activities
- Input validation
- Error handling
- REST API architecture

### Frontend
- Add activity form
- Activity table/list
- Summary cards
- Loading states
- Toast notifications
- Responsive UI
- Service & Repository architecture

---

## Project Structure

### Frontend Structure

```bash
frontend/src/
│
├── api/
├── repositories/
├── services/
├── components/
├── pages/
└── App.jsx
```

### Backend Structure

```bash
backend/app/
│
├── routes/
├── services/
├── schemas/
├── database/
└── main.py
```

---

# API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/activities` | Add activity |
| GET | `/activities` | Get all activities |
| GET | `/summary` | Get activity summary |
| DELETE | `/activities/{id}` | Delete activity |

---

# Backend Setup

## Navigate to backend

```bash
cd backend
```

## Create virtual environment

```bash
python -m venv venv
```

## Activate virtual environment

### Windows

```bash
venv\Scripts\activate
```

### Mac/Linux

```bash
source venv/bin/activate
```

## Install dependencies

```bash
pip install -r requirements.txt
```

## Run backend server

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

Swagger Docs:

```bash
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Run frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# Environment Variables

Create `.env` file inside frontend folder:

```env
VITE_API_URL=http://127.0.0.1:8000
```

---

# Future Improvements

- SQLite database integration
- Edit activity feature
- Authentication
- Dashboard charts
- Deployment

---

# Author

Siraj Musthafa