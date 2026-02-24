import React, { useState, useEffect } from 'react';
import { Layout, Play, RefreshCw, Send, Terminal, MessageSquare, CheckCircle } from 'lucide-react';
import ArchitectureGraph from './components/ArchitectureGraph';
import LayerDetail from './components/LayerDetail';
import { LAYERS } from './constants';
import { LayerType, SimulationStep } from './types';
import { analyzeRequest } from './services/geminiService';

const App: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<LayerType | null>(null);
  const [userInput, setUserInput] = useState('Schedule a meeting with Sarah for next Tuesday at 2 PM.');
  const [simulationState, setSimulationState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [finalOutput, setFinalOutput] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showLayers, setShowLayers] = useState(false);
  
  const [steps, setSteps] = useState<Record<LayerType, SimulationStep>>({
    [LayerType.PERCEPTION]: { layer: LayerType.PERCEPTION, status: 'idle', output: '' },
    [LayerType.MEMORY]: { layer: LayerType.MEMORY, status: 'idle', output: '' },
    [LayerType.REASONING]: { layer: LayerType.REASONING, status: 'idle', output: '' },
    [LayerType.ACTION]: { layer: LayerType.ACTION, status: 'idle', output: '' },
  });

  const runSimulation = async () => {
    if (!userInput.trim()) return;

    setSimulationState('running');
    setFinalOutput(null);
    setSteps({
      [LayerType.PERCEPTION]: { layer: LayerType.PERCEPTION, status: 'idle', output: '' },
      [LayerType.MEMORY]: { layer: LayerType.MEMORY, status: 'idle', output: '' },
      [LayerType.REASONING]: { layer: LayerType.REASONING, status: 'idle', output: '' },
      [LayerType.ACTION]: { layer: LayerType.ACTION, status: 'idle', output: '' },
    });

    try {
      // 1. Perception Layer
      setActiveLayer(LayerType.PERCEPTION);
      setSteps(prev => ({ ...prev, [LayerType.PERCEPTION]: { ...prev[LayerType.PERCEPTION], status: 'processing', output: 'Ingesting data...' } }));
      
      // Call API early to get all data, but simulate steps sequentially
      const analysis = await analyzeRequest(userInput);

      await new Promise(r => setTimeout(r, 1200)); // Visual delay
      setSteps(prev => ({ 
        ...prev, 
        [LayerType.PERCEPTION]: { layer: LayerType.PERCEPTION, status: 'complete', output: analysis.perception } 
      }));

      // 2. Memory Layer
      setActiveLayer(LayerType.MEMORY);
      setSteps(prev => ({ ...prev, [LayerType.MEMORY]: { ...prev[LayerType.MEMORY], status: 'processing', output: 'Retrieving context...' } }));
      
      await new Promise(r => setTimeout(r, 1200));
      setSteps(prev => ({ 
        ...prev, 
        [LayerType.MEMORY]: { layer: LayerType.MEMORY, status: 'complete', output: analysis.memory } 
      }));

      // 3. Reasoning Layer
      setActiveLayer(LayerType.REASONING);
      setSteps(prev => ({ ...prev, [LayerType.REASONING]: { ...prev[LayerType.REASONING], status: 'processing', output: 'Thinking...' } }));
      
      await new Promise(r => setTimeout(r, 1800)); // Longer for "thinking"
      setSteps(prev => ({ 
        ...prev, 
        [LayerType.REASONING]: { layer: LayerType.REASONING, status: 'complete', output: analysis.reasoning } 
      }));

      // 4. Action Layer
      setActiveLayer(LayerType.ACTION);
      setSteps(prev => ({ ...prev, [LayerType.ACTION]: { ...prev[LayerType.ACTION], status: 'processing', output: 'Executing...' } }));
      
      await new Promise(r => setTimeout(r, 1200));
      setSteps(prev => ({ 
        ...prev, 
        [LayerType.ACTION]: { layer: LayerType.ACTION, status: 'complete', output: analysis.action } 
      }));

      // Complete
      setActiveLayer(null);
      setSimulationState('completed');
      setFinalOutput(analysis.final_output);

    } catch (e) {
      console.error(e);
      setSimulationState('idle');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Layout className="text-blue-500 w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Agentic AI Architect
              </h1>
              <p className="text-xs text-slate-500 uppercase tracking-widest">Interactive Layer Visualization</p>
              <p className="text-xs text-slate-400 mt-1">Presented by <span className="text-white font-semibold">Anshu</span></p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <img src="/image/logo_employability.png" alt="Employability Logo" className="h-8" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 flex flex-col gap-6">
        
        {/* Simulation Control */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-green-400" />
            Run Simulation
          </h2>
          <div className="flex gap-2 mb-4">
            <input 
              type="text" 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && runSimulation()}
              disabled={simulationState === 'running'}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:opacity-50 text-sm text-white"
              placeholder="Enter a task for the agent..."
            />
            <button 
              onClick={runSimulation}
              disabled={simulationState === 'running' || !userInput}
              className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all ${
                simulationState === 'running' 
                  ? 'bg-slate-700 cursor-not-allowed text-slate-400'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'
              }`}
            >
              {simulationState === 'running' ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              Run
            </button>
          </div>
          
          {/* Visualizer Graph */}
          <ArchitectureGraph activeLayer={activeLayer} />
          <p className="text-center text-xs text-slate-500 mt-4 italic">
            Visual Data Flow: Perception → Memory → Reasoning → Action
          </p>
        </div>

        {/* FINAL OUTPUT CARD */}
        {finalOutput && simulationState === 'completed' && (
          <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-6 rounded-xl border border-green-500/30 shadow-lg animate-in fade-in slide-in-from-top-4 duration-700">
             <div className="flex items-center gap-3 mb-2">
               <div className="bg-green-500/20 p-2 rounded-full">
                  <CheckCircle className="w-5 h-5 text-green-400" />
               </div>
               <h3 className="text-lg font-bold text-green-100">Final Output</h3>
             </div>
             <div className="text-lg text-white font-medium pl-12">
               "{finalOutput}"
             </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-4 py-3 text-white font-medium transition-all"
          >
            History
          </button>
          <button 
            onClick={() => setShowLayers(!showLayers)}
            className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-4 py-3 text-white font-medium transition-all"
          >
            Layers
          </button>
        </div>

        {/* History Section */}
        {showHistory && (
          <div className="bg-black/80 p-4 rounded-xl border border-slate-800 font-mono text-xs h-64 overflow-y-auto shadow-inner">
            <div className="text-slate-500 border-b border-slate-800 pb-2 mb-2 sticky top-0 bg-black/80 backdrop-blur flex justify-between items-center">
              <span>&gt; System Internal Logs</span>
              {simulationState === 'running' && <span className="text-blue-400 animate-pulse">● Processing</span>}
            </div>
            {(Object.values(steps) as SimulationStep[]).map((step) => (
              <div key={step.layer} className={`mb-3 transition-opacity duration-500 ${step.status === 'idle' ? 'opacity-30' : 'opacity-100'}`}>
                <div className={`font-bold mb-1 uppercase tracking-wider ${
                  step.layer === LayerType.PERCEPTION ? 'text-blue-400' :
                  step.layer === LayerType.MEMORY ? 'text-amber-400' :
                  step.layer === LayerType.REASONING ? 'text-purple-400' : 'text-green-400'
                }`}>
                  [{step.layer}] {step.status === 'processing' && <span className="animate-pulse">...</span>}
                </div>
                <div className="pl-2 border-l-2 border-slate-800 text-slate-300 leading-relaxed">
                  {step.output || <span className="text-slate-700 italic">Waiting...</span>}
                </div>
              </div>
            ))}
            {simulationState === 'completed' && (
              <div className="text-green-500 mt-4 border-t border-slate-800 pt-2">
                &gt; Task execution confirmed.
              </div>
            )}
          </div>
        )}

        {/* Layers Section */}
        {showLayers && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LAYERS.map((layer) => (
                <LayerDetail 
                  key={layer.id} 
                  layer={layer} 
                  isActive={activeLayer === layer.id}
                />
              ))}
            </div>
            
            <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
              <h3 className="text-xl font-bold mb-3 text-white">How it works</h3>
              <div className="prose prose-invert prose-sm max-w-none text-slate-400">
                <p>
                  This architecture mimics human cognition. When you enter a prompt, it enters the 
                  <strong className="text-blue-400"> Perception</strong> layer, 
                  where raw text is converted into meaning.
                </p>
                <p>
                  The system then queries its <strong className="text-amber-400">Memory</strong> to see if it knows relevant 
                  information.
                </p>
                <p>
                  With input and context, the <strong className="text-purple-400">Reasoning</strong> engine (LLM) 
                  formulates a multi-step plan.
                </p>
                <p>
                  Finally, the <strong className="text-green-400">Action</strong> layer executes the plan, 
                  generating the <span className="text-white font-bold bg-green-900/40 px-1 rounded">Final Output</span> you see above.
                </p>
              </div>
            </div>
          </div>
        )}

      </main>
      
      <footer className="p-6 text-center text-slate-600 text-sm border-t border-slate-900 bg-slate-950">
        &copy; {new Date().getFullYear()} Agentic AI Architect. All systems operational.
      </footer>
    </div>
  );
};

export default App;