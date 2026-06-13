from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Dict, Any, List

app = FastAPI(title="NeuroTwin-AI API", description="Backend for Alzheimer's Early Detection & Brain Digital Twin Platform")

class PredictRequest(BaseModel):
    patient_id: str
    mri_scan_id: str

class ProgressionRequest(BaseModel):
    patient_id: str
    current_stage: str
    
class ExplainRequest(BaseModel):
    prediction_id: str

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/predict")
def predict(request: PredictRequest):
    # Mock prediction response
    return {
        "patient_id": request.patient_id,
        "prediction": "Early MCI",
        "probability": 0.85,
        "confidence_score": 0.92,
        "clinical_interpretation": "Patient exhibits patterns consistent with Early Mild Cognitive Impairment, primarily in the hippocampus."
    }

@app.post("/progression")
def progression_forecast(request: ProgressionRequest):
    return {
        "patient_id": request.patient_id,
        "forecast": {
            "6_months": "Early MCI",
            "1_year": "Late MCI",
            "3_years": "Late MCI",
            "5_years": "Alzheimer's Disease"
        },
        "conversion_risk": 0.75
    }

@app.post("/brain-analysis")
def brain_analysis(request: PredictRequest):
    return {
        "hippocampus": {"atrophy_score": 0.8, "volume": "low"},
        "entorhinal_cortex": {"atrophy_score": 0.7, "volume": "normal"},
        "temporal_lobe": {"atrophy_score": 0.5, "volume": "normal"}
    }

@app.post("/explain")
def explain(request: ExplainRequest):
    return {
        "prediction_id": request.prediction_id,
        "heatmap_url": "mock_heatmap.png",
        "key_regions": ["hippocampus", "entorhinal_cortex"]
    }

from llm.generator import MedicalReportGenerator
report_generator = MedicalReportGenerator()

@app.post("/report")
def generate_report(request: PredictRequest):
    # Mock gathering patient data based on request
    patient_data = {
        "patient_id": request.patient_id,
        "prediction": "Early MCI",
        "probability": 0.85,
        "confidence_score": 0.92,
        "mmse_score": 24,
        "conversion_risk_1yr": 0.45,
        "conversion_risk_3yr": 0.78
    }
    
    report = report_generator.generate_report(patient_data)
    return report

@app.post("/digital-twin")
def digital_twin(request: PredictRequest):
    return {
        "twin_id": f"twin_{request.patient_id}",
        "status": "synchronized",
        "last_update": "2026-06-13T12:00:00Z"
    }
