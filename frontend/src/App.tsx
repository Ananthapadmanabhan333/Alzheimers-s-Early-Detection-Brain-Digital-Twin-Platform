import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Activity, Brain, FileText, History, Home, LayoutDashboard, Settings, Upload, Zap } from 'lucide-react';
import MRIUploadCenter from './pages/MRIUploadCenter';
import DiseasePrediction from './pages/DiseasePrediction';
import DigitalTwin from './pages/DigitalTwin';

const BrainVisualization = () => <div className="p-8">Brain Visualization Dashboard (To be implemented)</div>;
const ProgressionForecast = () => <div className="p-8">Progression Forecast Dashboard (To be implemented)</div>;
const ExplainabilityViewer = () => <div className="p-8">Explainability Viewer (To be implemented)</div>;
const ClinicalReportGenerator = () => <div className="p-8">Clinical Report Generator (To be implemented)</div>;
const PatientHistoryTimeline = () => <div className="p-8">Patient History Timeline (To be implemented)</div>;
const AdminDashboard = () => <div className="p-8">Admin Dashboard (To be implemented)</div>;

const Sidebar = () => (
  <div className="w-64 bg-slate-900 text-slate-300 min-h-screen flex flex-col">
    <div className="p-6 font-bold text-xl text-white border-b border-slate-700 flex items-center gap-2">
      <Brain className="w-6 h-6 text-indigo-500" />
      NeuroTwin-AI
    </div>
    <nav className="flex-1 overflow-y-auto py-4">
      <ul className="space-y-1 px-3">
        {[
          { to: "/", icon: Home, label: "Overview" },
          { to: "/mri-upload", icon: Upload, label: "MRI Upload Center" },
          { to: "/brain-visualization", icon: Brain, label: "Brain Visualization" },
          { to: "/disease-prediction", icon: Activity, label: "Disease Prediction" },
          { to: "/progression-forecast", icon: LayoutDashboard, label: "Progression Forecast" },
          { to: "/explainability", icon: Zap, label: "Explainability Viewer" },
          { to: "/digital-twin", icon: Brain, label: "Digital Twin" },
          { to: "/clinical-report", icon: FileText, label: "Clinical Report" },
          { to: "/patient-history", icon: History, label: "Patient History" },
          { to: "/admin", icon: Settings, label: "Admin" },
        ].map((item) => (
          <li key={item.to}>
            <Link to={item.to} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </div>
);

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen bg-slate-50">
    <Sidebar />
    <main className="flex-1 bg-white overflow-y-auto">
      {children}
    </main>
  </div>
);

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<div className="p-8 text-2xl font-semibold">Welcome to NeuroTwin-AI Platform</div>} />
          <Route path="/mri-upload" element={<MRIUploadCenter />} />
          <Route path="/brain-visualization" element={<BrainVisualization />} />
          <Route path="/disease-prediction" element={<DiseasePrediction />} />
          <Route path="/progression-forecast" element={<ProgressionForecast />} />
          <Route path="/explainability" element={<ExplainabilityViewer />} />
          <Route path="/digital-twin" element={<DigitalTwin />} />
          <Route path="/clinical-report" element={<ClinicalReportGenerator />} />
          <Route path="/patient-history" element={<PatientHistoryTimeline />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
