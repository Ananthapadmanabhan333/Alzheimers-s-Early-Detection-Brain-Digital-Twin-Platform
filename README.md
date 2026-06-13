# NeuroTwin-AI: Alzheimer's Early Detection & Brain Digital Twin Platform

NeuroTwin-AI is an advanced, multidisciplinary medical AI platform designed for the early detection, progression forecasting, and simulation of Alzheimer's Disease (AD). By fusing cutting-edge deep learning techniques with a clinical-grade user interface, NeuroTwin-AI aims to transform raw neuroimaging and patient data into actionable clinical intelligence.

## 🚀 Features

- **Brain Digital Twin**: Interactive 3D visualization and longitudinal tracking of brain atrophy.
- **Advanced AI Architecture**: 
  - **3D Vision Transformers (ViT-3D)** for structural MRI analysis.
  - **Graph Attention Networks (GAT)** for modeling brain connectivity and disease propagation.
  - **Multimodal Fusion Engine** combining MRI embeddings with cognitive, genetic, and demographic data.
- **Explainable AI (XAI)**: Custom 3D GradCAM heatmaps to interpret AI decisions and localize affected brain regions.
- **Medical LLM & RAG**: Automated clinical report generation based on AI findings and established clinical guidelines (e.g., NIA, Alzheimer's Association).
- **Production-Ready**: Scalable microservices architecture using FastAPI, React (Vite), Docker, and Kubernetes.
- **MLOps Integrated**: Built-in support for MLflow (experiment tracking) and DVC (data versioning) using MONAI for neuroimaging pipelines.

## 🏗️ Architecture

1. **Frontend**: React + TypeScript + TailwindCSS + Vite. Provides responsive, premium dashboards.
2. **Backend**: FastAPI + Python. Handles RESTful API requests, LLM generation, and predictions.
3. **ML Engine**: PyTorch + MONAI. Contains the training scripts and model architectures.
4. **Deployment**: Docker Compose for local development, Kubernetes manifests for production.

## 🛠️ Getting Started

### Prerequisites
- Docker and Docker Compose
- Python 3.11+
- Node.js 20+

### Running Locally (Docker)
The easiest way to run the entire platform is via Docker Compose:

```bash
# Build and start the containers
docker-compose up --build
```
- Frontend will be available at: `http://localhost:5173`
- Backend API will be available at: `http://localhost:8000`

### Local Development Setup

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**ML Pipeline:**
```bash
cd ml
pip install -r requirements.txt
dvc init
# Run the training script (requires ADNI/OASIS data in ml/data)
python train.py
```

## 📚 Documentation
For detailed information on the methodologies and system architecture, please refer to the draft research paper located in `research/paper_draft.md`.

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
