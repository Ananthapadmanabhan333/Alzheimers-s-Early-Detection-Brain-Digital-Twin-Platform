import React, { useState } from 'react';
import { UploadCloud, File, CheckCircle, AlertCircle } from 'lucide-react';

const MRIUploadCenter = () => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [prediction, setPrediction] = useState<any>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles: File[]) => {
    setFiles([...files, ...newFiles]);
  };

  const simulateUpload = () => {
    if (files.length === 0) return;
    setUploading(true);
    setProgress(0);
    setPrediction(null);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          fetchPrediction();
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const fetchPrediction = async () => {
    try {
      // Typically we would use VITE_API_URL here, but hardcoding for demo
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patient_id: "PT-001",
          mri_scan_id: "SCAN-001"
        }),
      });
      const data = await response.json();
      setPrediction(data);
    } catch (error) {
      console.error("Error fetching prediction:", error);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-2">MRI Upload Center</h1>
      <p className="text-slate-500 mb-8">Upload DICOM or NIfTI structural MRI scans for immediate AI analysis and Alzheimer's early detection.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div 
            className={`border-2 border-dashed rounded-xl p-10 text-center flex flex-col items-center justify-center transition-colors
              ${dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-400 bg-slate-50'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <UploadCloud className={`w-16 h-16 mb-4 ${dragActive ? 'text-indigo-600' : 'text-slate-400'}`} />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">Drag & Drop MRI Scans Here</h3>
            <p className="text-slate-500 mb-6">Supported formats: .dcm, .nii, .nii.gz</p>
            
            <input 
              type="file" 
              id="file-upload" 
              className="hidden" 
              multiple 
              onChange={handleChange}
              accept=".dcm,.nii,.nii.gz"
            />
            <label htmlFor="file-upload" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors cursor-pointer shadow-md shadow-indigo-200">
              Select Files
            </label>
          </div>

          {files.length > 0 && (
            <div className="mt-8">
              <h4 className="font-semibold text-slate-700 mb-3">Queued Files</h4>
              <div className="space-y-3">
                {files.map((file, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white border border-slate-200 p-3 rounded-lg shadow-sm">
                    <File className="text-indigo-500 w-5 h-5" />
                    <div className="flex-1 truncate text-sm font-medium text-slate-700">{file.name}</div>
                    <div className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={simulateUpload}
                disabled={uploading}
                className="mt-6 w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors disabled:bg-slate-400"
              >
                {uploading ? 'Processing...' : 'Start AI Analysis'}
              </button>

              {uploading && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1 text-slate-600">
                    <span>Uploading & Preprocessing</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div>
          {prediction ? (
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-indigo-600 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle className="w-6 h-6 text-indigo-200" />
                  <h3 className="text-xl font-semibold">Analysis Complete</h3>
                </div>
                <p className="text-indigo-100 opacity-90">Patient ID: {prediction.patient_id}</p>
              </div>
              <div className="p-6">
                <div className="mb-6">
                  <div className="text-sm font-medium text-slate-500 mb-1">AI Prediction</div>
                  <div className="text-3xl font-bold text-slate-800">{prediction.prediction}</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="text-sm text-slate-500 mb-1">Probability</div>
                    <div className="text-2xl font-bold text-indigo-600">{(prediction.probability * 100).toFixed(1)}%</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="text-sm text-slate-500 mb-1">Model Confidence</div>
                    <div className="text-2xl font-bold text-emerald-600">{(prediction.confidence_score * 100).toFixed(1)}%</div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-sm font-medium text-slate-500 mb-2">Clinical Interpretation</div>
                  <div className="bg-indigo-50 text-indigo-900 p-4 rounded-lg text-sm leading-relaxed border border-indigo-100">
                    {prediction.clinical_interpretation}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-white border border-slate-300 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors">View Brain Maps</button>
                  <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">Generate Report</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl border border-dashed border-slate-300 h-full flex flex-col items-center justify-center p-8 text-center text-slate-500">
              <AlertCircle className="w-12 h-12 mb-4 text-slate-300" />
              <p>Upload a scan and run the AI analysis to view the prediction results here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MRIUploadCenter;
