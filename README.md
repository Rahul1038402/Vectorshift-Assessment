🚀 Pipeline Builder

A simple pipeline builder with a React frontend and a FastAPI backend. Users can add nodes and edges to a graph, then submit the pipeline for validation and analysis. The backend checks if the pipeline is a valid Directed Acyclic Graph (DAG) and returns stats.

📂 Project Structure

.
├── frontend/        # React app (Create React App)
├── backend/         # FastAPI app
│   └── main.py
├── requirements.txt # Backend dependencies
└── README.md

⚙️ Setup Instructions

1. Clone the repo

git clone <repo-url>
cd <repo-folder>

2. Backend (FastAPI)

cd backend
python -m venv venv

# Activate venv
# Mac/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000

* Backend runs at http://localhost:8000
* Endpoints:
  * GET / → API info
  * GET /health → health check
  * POST /pipelines/parse → analyze pipeline

3. Frontend (React)

cd frontend
npm install
npm start

* Frontend runs at http://localhost:3000
* Submits pipeline data to backend http://localhost:8000/pipelines/parse

🧪 Usage

1. Start backend (uvicorn)
2. Start frontend (npm start)
3. Add nodes & edges in the UI
4. Click "Submit Pipeline" → See DAG validation & pipeline stats