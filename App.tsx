import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Gamepad2, 
  UploadCloud, 
  Bot, 
  Settings, 
  CheckCircle, 
  AlertCircle,
  Download,
  Copy,
  Activity,
  User
} from 'lucide-react';
import { FLOWER_STYLES, AGENTS, FOLLOW_UP_QUESTIONS, SAMPLE_TEXT, TRANSLATIONS } from './constants';
import { AppState, LogEntry, Agent } from './types';
import { MermaidRenderer } from './components/MermaidRenderer';
import { GameCenter } from './components/Games';

const App: React.FC = () => {
  // State
  const [state, setState] = useState<AppState>({
    theme: 'Light',
    lang: '繁體中文',
    activeTab: 'dashboard',
    credits: 1000
  });

  const [docText, setDocText] = useState('');
  const [mermaidCode, setMermaidCode] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('sakura');
  const [activityLog, setActivityLog] = useState<LogEntry[]>([]);
  const [stats, setStats] = useState({ flowcharts: 0, tokens: 0 });
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [apiKey, setApiKey] = useState('');

  // Helpers
  const t = TRANSLATIONS[state.lang];
  const isDark = state.theme === 'Dark';

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  const addLog = (message: string, status: LogEntry['status'] = 'info') => {
    const entry: LogEntry = {
      time: new Date().toLocaleTimeString(),
      message,
      status
    };
    setActivityLog(prev => [entry, ...prev].slice(0, 10));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setDocText(ev.target?.result as string);
        addLog(`Uploaded file: ${file.name}`, 'success');
      };
      reader.readAsText(file);
    }
  };

  const loadSample = () => {
    setDocText(SAMPLE_TEXT);
    addLog('Loaded sample text', 'success');
  };

  const generateFlowchart = () => {
    setIsProcessing(true);
    // Simulate API call delay
    setTimeout(() => {
      const style = FLOWER_STYLES[selectedStyle];
      const code = `flowchart TD
    subgraph 國際法規蒐集
        A[蒐集美國、歐盟、澳洲<br/>中國大陸、韓國、新加坡<br/>及IMDRF法規]
    end
    subgraph 分析比較
        B[分析各國管理法規異同]
    end
    subgraph 產出報告
        C[完成各國法規摘要<br/>及我國參採建議]
    end
    A --> B --> C
    click A href "#" "詳細法規"
    click C href "#" "參採建議"
    
    ${style.mermaid}
    class A,B,C ${selectedStyle}`;
      
      setMermaidCode(code);
      setStats(prev => ({ flowcharts: prev.flowcharts + 1, tokens: prev.tokens + 1500 }));
      setIsProcessing(false);
      addLog('Generated flowchart successfully', 'success');
    }, 1500);
  };

  // --- Components ---

  const Sidebar = () => (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-700 flex flex-col h-screen fixed left-0 top-0 z-10 transition-colors duration-300">
      <div className="p-6 border-b border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2 font-bold text-rose-500 text-xl">
           <span>🌸</span> Agentic Flow
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <button 
          onClick={() => setState({...state, activeTab: 'dashboard'})}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${state.activeTab === 'dashboard' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 font-semibold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800'}`}
        >
          <LayoutDashboard size={20} />
          {t.dashboard}
        </button>
        <button 
          onClick={() => setState({...state, activeTab: 'flowchart'})}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${state.activeTab === 'flowchart' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 font-semibold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800'}`}
        >
          <FileText size={20} />
          {t.gen_flow}
        </button>
        <button 
          onClick={() => setState({...state, activeTab: 'games'})}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${state.activeTab === 'games' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 font-semibold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800'}`}
        >
          <Gamepad2 size={20} />
          {t.games}
        </button>
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-slate-800 space-y-4">
        <div className="bg-gray-50 dark:bg-slate-800 p-3 rounded-lg">
           <div className="text-xs font-bold text-gray-500 uppercase mb-2">Settings</div>
           <div className="flex gap-2 mb-2">
             <button onClick={() => setState({...state, theme: 'Light'})} className={`flex-1 text-xs py-1 rounded ${state.theme === 'Light' ? 'bg-white shadow text-black' : 'text-gray-400'}`}>Light</button>
             <button onClick={() => setState({...state, theme: 'Dark'})} className={`flex-1 text-xs py-1 rounded ${state.theme === 'Dark' ? 'bg-slate-700 shadow text-white' : 'text-gray-400'}`}>Dark</button>
           </div>
           <div className="flex gap-2">
             <button onClick={() => setState({...state, lang: 'English'})} className={`flex-1 text-xs py-1 rounded ${state.lang === 'English' ? 'bg-white dark:bg-slate-700 shadow' : 'text-gray-400'}`}>EN</button>
             <button onClick={() => setState({...state, lang: '繁體中文'})} className={`flex-1 text-xs py-1 rounded ${state.lang === '繁體中文' ? 'bg-white dark:bg-slate-700 shadow' : 'text-gray-400'}`}>繁中</button>
           </div>
        </div>
        
        <div className="text-xs text-center text-gray-400">
           v2.0.0 | React + TS
        </div>
      </div>
    </aside>
  );

  const DashboardView = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{t.title}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg">
           <h3 className="text-lg opacity-80 mb-2">Total Agents</h3>
           <div className="text-4xl font-bold">{AGENTS.length}</div>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-6 rounded-2xl text-white shadow-lg">
           <h3 className="text-lg opacity-80 mb-2">Active Agents</h3>
           <div className="text-4xl font-bold">{AGENTS.filter(a => a.enabled).length}</div>
        </div>
        <div className="bg-gradient-to-br from-blue-400 to-cyan-500 p-6 rounded-2xl text-white shadow-lg">
           <h3 className="text-lg opacity-80 mb-2">Flowcharts Generated</h3>
           <div className="text-4xl font-bold">{stats.flowcharts}</div>
        </div>
        <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-6 rounded-2xl text-white shadow-lg">
           <h3 className="text-lg opacity-80 mb-2">Tokens Used</h3>
           <div className="text-4xl font-bold">{stats.tokens}</div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2 dark:text-white">
          <Activity size={18} /> Recent Activity
        </h3>
        <div className="space-y-3">
          {activityLog.length === 0 && <p className="text-gray-400 italic">No activity yet.</p>}
          {activityLog.map((log, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-900 rounded-lg border-l-4 border-l-indigo-500">
              {log.status === 'success' ? <CheckCircle className="text-green-500" size={16} /> : 
               log.status === 'error' ? <AlertCircle className="text-red-500" size={16} /> : 
               <div className="w-4 h-4 rounded-full bg-blue-400" />}
              <span className="text-xs font-mono text-gray-400">{log.time}</span>
              <span className="text-sm dark:text-gray-300">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const FlowchartView = () => (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Upload Section */}
      <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
         <h3 className="text-xl font-bold mb-6 flex items-center gap-2 dark:text-white">
            <UploadCloud className="text-rose-500" /> {t.upload}
         </h3>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-3">
               <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-slate-900 dark:border-slate-600 hover:bg-gray-100 dark:hover:border-gray-500 dark:hover:bg-slate-800 transition-all">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <UploadCloud className="w-8 h-8 mb-3 text-gray-400" />
                      <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">TXT, MD, CSV (MAX 10MB)</p>
                  </div>
                  <input type="file" className="hidden" onChange={handleFileUpload} />
               </label>
            </div>
            <div className="flex items-center justify-center">
               <button 
                onClick={loadSample}
                className="w-full py-4 px-6 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-xl font-semibold transition-colors">
                  Load Sample Text
               </button>
            </div>
         </div>
         {docText && (
           <div className="mt-6 p-4 bg-gray-50 dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700">
             <div className="text-xs font-bold text-gray-400 uppercase mb-2">{t.preview}</div>
             <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 font-mono">{docText}</p>
           </div>
         )}
      </section>

      {/* Styles & Generate */}
      {docText && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
                 <h3 className="text-lg font-bold mb-4 dark:text-white">{t.agents}</h3>
                 <div className="space-y-3">
                    {AGENTS.map(agent => (
                      <label key={agent.name} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all ${selectedAgents.includes(agent.name) ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20' : 'border-gray-200 dark:border-slate-700'}`}>
                         <input 
                            type="checkbox" 
                            className="w-5 h-5 text-rose-600 rounded focus:ring-rose-500" 
                            checked={selectedAgents.includes(agent.name)}
                            onChange={(e) => {
                              if(e.target.checked) setSelectedAgents([...selectedAgents, agent.name]);
                              else setSelectedAgents(selectedAgents.filter(n => n !== agent.name));
                            }}
                         />
                         <div className="ml-3">
                            <span className="block text-sm font-medium text-gray-900 dark:text-white">{agent.name}</span>
                            <span className="block text-xs text-gray-500 dark:text-gray-400">{agent.model} • {agent.provider}</span>
                         </div>
                      </label>
                    ))}
                 </div>
                 
                 <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.prompt}</label>
                    <textarea 
                      className="w-full p-3 rounded-lg border border-gray-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none text-sm"
                      rows={3}
                      defaultValue="請根據以上文件，產生更詳細、專業的醫療器材來源流向管理流程圖..."
                    ></textarea>
                 </div>

                 <button 
                    onClick={generateFlowchart}
                    disabled={isProcessing}
                    className="mt-6 w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg shadow-rose-200 dark:shadow-none transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                 >
                    {isProcessing ? 'Processing...' : t.gen}
                 </button>
              </div>
           </div>

           <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
               <h3 className="text-lg font-bold mb-4 dark:text-white">{t.styles}</h3>
               <div className="grid grid-cols-2 gap-3">
                 {Object.entries(FLOWER_STYLES).map(([key, style]) => (
                   <button 
                     key={key}
                     onClick={() => {
                        setSelectedStyle(key);
                        addLog(`Changed style to ${style.name_en}`, 'info');
                     }}
                     className={`p-3 rounded-lg text-sm font-medium transition-all text-left relative overflow-hidden group ${selectedStyle === key ? 'ring-2 ring-rose-500' : 'hover:bg-gray-50 dark:hover:bg-slate-700'}`}
                     style={{ 
                       backgroundColor: state.theme === 'Light' ? style.colors.primary : undefined,
                       color: state.theme === 'Light' ? style.colors.text : undefined,
                       borderColor: style.colors.stroke 
                     }}
                   >
                     {state.lang === 'English' ? style.name_en : style.name_zh}
                     <div className="w-2 h-full absolute left-0 top-0" style={{ backgroundColor: style.colors.stroke }}></div>
                   </button>
                 ))}
               </div>
           </div>
        </section>
      )}

      {/* Result Area */}
      {mermaidCode && (
        <section className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold dark:text-white">Flowchart Result</h3>
            <div className="flex gap-2">
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg" title="Copy Code">
                <Copy size={18} />
              </button>
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg" title="Download SVG">
                <Download size={18} />
              </button>
            </div>
          </div>
          
          <MermaidRenderer chart={mermaidCode} />

          <div className="mt-8">
            <h4 className="font-bold text-gray-700 dark:text-gray-300 mb-4">Follow-up Questions</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FOLLOW_UP_QUESTIONS.slice(0, 4).map((q, i) => (
                <div key={i} className="p-4 bg-gray-50 dark:bg-slate-900 rounded-xl text-sm text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 cursor-pointer transition-colors">
                  {q}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );

  return (
    <div className="min-h-screen pl-64 transition-all duration-300 bg-gray-50 dark:bg-slate-950">
      <Sidebar />
      <main className="p-8 max-w-7xl mx-auto">
        {state.activeTab === 'dashboard' && <DashboardView />}
        {state.activeTab === 'flowchart' && <FlowchartView />}
        {state.activeTab === 'games' && (
           <div className="animate-in zoom-in-95 duration-500">
             <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">{t.games}</h2>
             <GameCenter 
                credits={state.credits} 
                onUpdateCredits={(c) => setState({...state, credits: c})} 
                lang={state.lang}
             />
           </div>
        )}
      </main>
    </div>
  );
};

export default App;