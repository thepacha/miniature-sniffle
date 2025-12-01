import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Analyzer from './components/Analyzer';
import History from './components/History';
import { ViewState, QAInteraction, InteractionType } from './types';
import { Menu, Layout, Settings, LogOut, X } from 'lucide-react';

// Mock Data for initial state
const MOCK_DATA: QAInteraction[] = [
    {
        id: "10239",
        agentName: "Alex M.",
        customerName: "Jane Doe",
        date: new Date(Date.now() - 86400000 * 2).toISOString(),
        type: InteractionType.CHAT,
        transcript: "...",
        status: 'completed',
        analysis: {
            overallScore: 92,
            summary: "Excellent handling of a refund request. Agent was empathetic and quick.",
            sentiment: "Positive",
            criteria: [],
            strengths: [],
            weaknesses: [],
            coachingTips: [],
            criticalFlags: []
        }
    },
    {
        id: "10245",
        agentName: "Sarah J.",
        customerName: "Bob Smith",
        date: new Date(Date.now() - 86400000).toISOString(),
        type: InteractionType.CALL,
        transcript: "...",
        status: 'completed',
        analysis: {
            overallScore: 78,
            summary: "Solved the problem but tone was a bit robotic.",
            sentiment: "Neutral",
            criteria: [],
            strengths: [],
            weaknesses: [],
            coachingTips: [],
            criticalFlags: []
        }
    }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [evaluations, setEvaluations] = useState<QAInteraction[]>(MOCK_DATA);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // In a real app, this would be a specific selected ID state
  const [selectedEvaluationId, setSelectedEvaluationId] = useState<string | null>(null);

  const handleAnalysisComplete = (newInteraction: QAInteraction) => {
    setEvaluations(prev => [...prev, newInteraction]);
  };

  const handleNavigation = (view: ViewState) => {
      setCurrentView(view);
      setSelectedEvaluationId(null);
      setIsMobileMenuOpen(false);
  };

  const handleHistorySelect = (id: string) => {
      // For simplicity in this demo, we aren't building a full detail view separate from Analyzer.
      // In a full app, this would open a detail modal or page.
      // We will just alert for now or console log.
      console.log("Selected", id);
      alert("Detail view for history items would go here. Try creating a new analysis!");
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
         <div className="h-full flex flex-col">
            <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                        <Layout size={18} className="text-white" />
                    </div>
                    AutoQA.ai
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
                    <X size={24} />
                </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
                <SidebarItem 
                    icon={<Layout size={20} />} 
                    label="Dashboard" 
                    active={currentView === 'dashboard'} 
                    onClick={() => handleNavigation('dashboard')} 
                />
                <SidebarItem 
                    icon={<Settings size={20} />} 
                    label="Run Analysis" 
                    active={currentView === 'analyzer'} 
                    onClick={() => handleNavigation('analyzer')} 
                />
                <SidebarItem 
                    icon={<LogOut size={20} />} 
                    label="History" 
                    active={currentView === 'history'} 
                    onClick={() => handleNavigation('history')} 
                />
            </nav>

            <div className="p-6 border-t border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                        JD
                    </div>
                    <div>
                        <p className="text-sm font-medium">Jane Doe</p>
                        <p className="text-xs text-slate-500">QA Lead</p>
                    </div>
                </div>
            </div>
         </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-slate-500">
                <Menu size={24} />
            </button>
            <h1 className="text-lg font-semibold text-slate-800">
                {currentView === 'dashboard' && 'Overview'}
                {currentView === 'analyzer' && 'Interaction Analyzer'}
                {currentView === 'history' && 'Evaluation Logs'}
            </h1>
            <div className="flex items-center gap-4">
                 <button className="text-sm font-medium text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors hidden sm:block">
                    Export Report
                 </button>
            </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
            <div className="max-w-7xl mx-auto h-full">
                {currentView === 'dashboard' && <Dashboard data={evaluations} />}
                {currentView === 'analyzer' && <Analyzer onAnalysisComplete={handleAnalysisComplete} />}
                {currentView === 'history' && <History data={evaluations} onSelect={handleHistorySelect} />}
            </div>
        </div>
      </main>
    </div>
  );
};

// Helper Component for Sidebar Items
const SidebarItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
    <button 
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            active 
            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
        }`}
    >
        {icon}
        <span className="font-medium text-sm">{label}</span>
    </button>
);

export default App;