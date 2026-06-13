import React, { useEffect, useState } from 'react';
import { Activity, AlertTriangle, ArrowUpRight, Brain, Clock, ShieldAlert } from 'lucide-react';

const DiseasePrediction = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data for the dashboard
    setTimeout(() => {
      setData({
        patient_id: "PT-8472",
        age: 72,
        sex: "Female",
        mmse_score: 24,
        moca_score: 21,
        apoe_status: "e3/e4",
        prediction: "Early MCI",
        probability: 0.82,
        conversion_risk_1yr: 0.45,
        conversion_risk_3yr: 0.78,
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center h-full">
        <div className="animate-spin text-indigo-600">
          <Activity className="w-12 h-12" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Disease Prediction Dashboard</h1>
          <p className="text-slate-500">Comprehensive risk analysis and early detection assessment.</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-slate-500">Patient ID</div>
          <div className="text-xl font-bold text-slate-800">{data.patient_id}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Main Prediction Card */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-32 h-32 rounded-full border-8 border-indigo-100 flex items-center justify-center relative flex-shrink-0">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="60" cy="60" r="56" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-indigo-600" strokeDasharray={`${data.probability * 351} 351`} />
            </svg>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">{(data.probability * 100).toFixed(0)}%</div>
              <div className="text-xs text-slate-500 font-medium">Confidence</div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-6 h-6 text-indigo-600" />
              <h2 className="text-xl font-semibold text-slate-800">Current Diagnosis Prediction</h2>
            </div>
            <div className="text-4xl font-bold text-indigo-600 mb-4">{data.prediction}</div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Based on the multimodal analysis of structural MRI, cognitive assessments, and genetic profiling, the model indicates patterns strongly associated with Early Mild Cognitive Impairment.
            </p>
          </div>
        </div>

        {/* Risk Card */}
        <div className="bg-rose-50 rounded-xl shadow-sm border border-rose-100 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <h3 className="font-semibold text-rose-900">Conversion Risk</h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1 text-rose-800">
                  <span>1 Year Risk</span>
                  <span className="font-bold">{(data.conversion_risk_1yr * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-rose-200 rounded-full h-2">
                  <div className="bg-rose-600 h-2 rounded-full" style={{ width: `${data.conversion_risk_1yr * 100}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1 text-rose-800">
                  <span>3 Year Risk</span>
                  <span className="font-bold">{(data.conversion_risk_3yr * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-rose-200 rounded-full h-2">
                  <div className="bg-rose-600 h-2 rounded-full" style={{ width: `${data.conversion_risk_3yr * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>
          <button className="mt-6 w-full flex items-center justify-center gap-2 text-rose-700 bg-white border border-rose-200 py-2 rounded-lg text-sm font-medium hover:bg-rose-50 transition-colors">
            View Survival Curves <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-slate-100 text-slate-600 rounded-lg"><Clock className="w-6 h-6" /></div>
          <div>
            <div className="text-sm font-medium text-slate-500 mb-1">Age / Sex</div>
            <div className="text-xl font-bold text-slate-800">{data.age} / {data.sex}</div>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Activity className="w-6 h-6" /></div>
          <div>
            <div className="text-sm font-medium text-slate-500 mb-1">MMSE Score</div>
            <div className="text-xl font-bold text-slate-800">{data.mmse_score} <span className="text-sm font-normal text-slate-400">/ 30</span></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><Brain className="w-6 h-6" /></div>
          <div>
            <div className="text-sm font-medium text-slate-500 mb-1">MoCA Score</div>
            <div className="text-xl font-bold text-slate-800">{data.moca_score} <span className="text-sm font-normal text-slate-400">/ 30</span></div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><AlertTriangle className="w-6 h-6" /></div>
          <div>
            <div className="text-sm font-medium text-slate-500 mb-1">APOE Genotype</div>
            <div className="text-xl font-bold text-slate-800">{data.apoe_status}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseasePrediction;
