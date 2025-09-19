# 🚀 Pipeline Builder

A simple **pipeline builder** with a **React frontend** and a **FastAPI backend**. Users can add nodes and edges to a graph, then submit the pipeline for validation and analysis. The backend checks if the pipeline is a valid **Directed Acyclic Graph (DAG)** and returns stats.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-007ACC?style=for-the-badge&logo=javascript&logoColor=white)

## ✨ Features

### 📊 Visual Pipeline Builder
- **Drag & Drop Interface**: Intuitive node and edge creation
- **Real-time Validation**: Instant DAG validation feedback
- **Pipeline Analysis**: Get detailed pipeline statistics

### 🔧 Backend Processing
- **DAG Validation**: Ensures pipeline is a valid Directed Acyclic Graph
- **Performance Analytics**: Returns comprehensive pipeline metrics
- **RESTful API**: Clean API endpoints for frontend integration

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **JavaScript** - Java-safe JavaScript
- **Create React App** - Quick setup and development

### Backend
- **FastAPI** - High-performance Python web framework
- **Python 3.8+** - Recommended Python version
- **Uvicorn** - ASGI server for FastAPI

## 📁 Project Structure

```
.
├── frontend/        # React app (Create React App)
├── backend/         # FastAPI app
│   └── main.py
├── requirements.txt # Backend dependencies
└── README.md
```

## 🚀 Local Development

### Prerequisites

- **Python 3.8+**
- **Node.js 18+**
- **Git**

### Backend Setup

1. **Clone the repository**
```bash
git clone https://github.com/Rahul1038402/Vectorshift-Assessment.git
```

2. **Navigate to backend directory**
```bash
cd backend
```

3. **Create and activate virtual environment**

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/macOS:**
```bash
python -m venv venv
source venv/bin/activate
```

4. **Install dependencies**
```bash
pip install -r requirements.txt
```

5. **Start the backend server**
```bash
uvicorn main:app --reload --port 8000
```

- Backend runs at **http://localhost:8000**

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

- Frontend runs at **http://localhost:3000**

## 🔑 API Endpoints

### Pipeline Management
- `GET /` - API information
- `GET /health` - Health check
- `POST /pipelines/parse` - Analyze pipeline and validate DAG

## 🧪 Usage

1. **Start backend server**
```bash
uvicorn main:app --reload --port 8000
```

2. **Start frontend application**
```bash
npm start
```

3. **Build your pipeline**
   - Add nodes and edges in the UI
   - Connect components to create your workflow

4. **Submit for analysis**
   - Click **"Submit Pipeline"**
   - View DAG validation results and pipeline statistics

---