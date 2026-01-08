import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Users, Database, Sparkles, Send, ShieldCheck, Search, Download, Trash2 } from 'lucide-react';
import { getContacts, flushStorage } from '../services/storageService';
import { runTerminalCommand } from '../services/geminiService';
import { TerminalLog } from '../types';

const SettingsDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'crm' | 'db' | 'seo' | 'terminal'>('crm');

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-3xl font-bold mb-6">Admin Console</h2>
      <div className="flex gap-4 mb-6 border-b border-gray-800 pb-2 overflow-x-auto">
         <TabButton active={activeTab === 'crm'} onClick={() => setActiveTab('crm')} icon={<Users />} label="CRM" />
         <TabButton active={activeTab === 'db'} onClick={() => setActiveTab('db')} icon={<Database />} label="Database" />
         <TabButton active={activeTab === 'seo'} onClick={() => setActiveTab('seo')} icon={<Sparkles />} label="AI SEO" />
         <TabButton active={activeTab === 'terminal'} onClick={() => setActiveTab('terminal')} icon={<Terminal />} label="Terminal" />
      </div>

      <div className="flex-1 bg-gray-900 rounded-xl border border-gray-800 overflow-hidden relative">
        {activeTab === 'crm' && <CRMView />}
        {activeTab === 'db' && <DatabaseView />}
        {activeTab === 'seo' && <SEOView />}
        {activeTab === 'terminal' && <TerminalView />}
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick} 
    className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-colors whitespace-nowrap ${active ? 'bg-gray-800 text-white border-b-2 border-amber-500' : 'text-gray-400 hover:text-white'}`}
  >
    {icon} <span>{label}</span>
  </button>
);

// --- Sub-Components ---

const CRMView = () => {
  const contacts = getContacts();
  const handleExport = () => {
      const csv = [
          ['ID', 'Name', 'Email', 'Role', 'Last Active', 'Notes'],
          ...contacts.map(c => [c.id, c.name, c.email, c.role, c.lastActive, c.notes])
      ].map(e => e.join(',')).join('\n');
      
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'crm_export.csv';
      a.click();
  };

  return (
    <div className="p-6 h-full overflow-y-auto">
      <div className="flex justify-between mb-4">
        <h3 className="text-xl font-bold">Community Relationship Management</h3>
        <button onClick={handleExport} className="bg-amber-600 hover:bg-amber-700 transition px-4 py-2 rounded text-sm font-semibold flex items-center gap-2">
            <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-gray-400 border-b border-gray-800">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Last Active</th>
            <th className="p-3">Notes</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(c => (
            <tr key={c.id} className="border-b border-gray-800 hover:bg-gray-800">
              <td className="p-3 font-medium">{c.name}</td>
              <td className="p-3 text-gray-400">{c.email}</td>
              <td className="p-3">
                <span className={`px-2 py-1 rounded text-xs ${c.role === 'Donor' ? 'bg-green-900 text-green-300' : 'bg-blue-900 text-blue-300'}`}>
                  {c.role}
                </span>
              </td>
              <td className="p-3 text-gray-400">{c.lastActive}</td>
              <td className="p-3 text-gray-500 italic">{c.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const DatabaseView = () => {
  const [data, setData] = useState<any>({});
  
  useEffect(() => {
    const videos = localStorage.getItem('scripturestream_videos');
    const crm = localStorage.getItem('scripturestream_crm');
    const fav = localStorage.getItem('scripturestream_favorites');
    setData({
      videos: videos ? JSON.parse(videos) : [],
      crm: crm ? JSON.parse(crm) : [],
      favorites: fav ? JSON.parse(fav) : []
    });
  }, []);

  const handleFlush = () => {
      if (confirm('Are you sure you want to delete all data and reset the app?')) {
          flushStorage();
      }
  };

  return (
    <div className="p-0 h-full flex flex-col">
       <div className="p-4 bg-gray-800 border-b border-gray-700 flex justify-between items-center">
         <span className="font-mono text-sm text-green-400">db_viewer v1.0 connected</span>
         <button onClick={handleFlush} className="text-xs bg-red-900/50 text-red-300 px-3 py-1.5 rounded border border-red-900 hover:bg-red-900 flex items-center gap-2 transition">
             <Trash2 className="w-3 h-3" /> Flush LocalStorage
         </button>
       </div>
       <pre className="flex-1 p-6 overflow-auto text-xs font-mono text-blue-300 bg-[#0d1117]">
         {JSON.stringify(data, null, 2)}
       </pre>
    </div>
  );
};

const SEOView = () => {
  return (
    <div className="p-10 flex flex-col items-center justify-center h-full text-center">
      <Sparkles className="w-16 h-16 text-purple-500 mb-4" />
      <h3 className="text-2xl font-bold mb-2">AI-Assisted SEO Engine</h3>
      <p className="text-gray-400 max-w-md mb-6">
        This module runs automatically during the upload process to optimize titles, generate engaging descriptions, and create relevant tags using Gemini 2.5 Flash.
      </p>
      <div className="bg-gray-800 p-6 rounded-lg max-w-lg w-full text-left border border-gray-700">
         <p className="font-mono text-green-400 text-sm mb-2">$ systemctl status ai-seo</p>
         <div className="space-y-2">
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
               <span className="text-sm">Model: gemini-3-flash-preview</span>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
               <span className="text-sm">API Latency: 45ms</span>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
               <span className="text-sm">Auto-Tagging: Enabled</span>
            </div>
         </div>
      </div>
    </div>
  );
};

const TerminalView = () => {
  const [logs, setLogs] = useState<TerminalLog[]>([
    { type: 'system', content: 'ScriptureStream OS [Version 1.0.4]', timestamp: new Date().toISOString() },
    { type: 'system', content: '(c) 2024 Open Source Project. All rights reserved.', timestamp: new Date().toISOString() },
    { type: 'system', content: 'Type "help" for commands or "oauth" to login.', timestamp: new Date().toISOString() }
  ]);
  const [input, setInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim();
    const newLogs = [...logs, { type: 'input', content: cmd, timestamp: new Date().toISOString() } as TerminalLog];
    setLogs(newLogs);
    setInput('');

    // Mock Client-side commands
    if (cmd === 'clear') {
        setLogs([]);
        return;
    }

    if (cmd === 'oauth') {
        setLogs(prev => [...prev, { type: 'system', content: 'Initiating OAuth 2.0 Flow...', timestamp: new Date().toISOString() }]);
        setTimeout(() => {
             setLogs(prev => [...prev, { type: 'system', content: 'Redirecting to provider...', timestamp: new Date().toISOString() }]);
             setTimeout(() => {
                 setIsAuthenticated(true);
                 setLogs(prev => [...prev, { type: 'system', content: 'Authentication Successful. Token: gcp_mock_8f7d9s87f', timestamp: new Date().toISOString() }]);
             }, 1000);
        }, 800);
        return;
    }

    if (cmd === 'help') {
        setLogs(prev => [...prev, { type: 'system', content: `
Available Commands:
  help      - Show this message
  clear     - Clear terminal
  oauth     - Authenticate via OAuth provider
  [query]   - Chat with Gemini AI System Admin
        `, timestamp: new Date().toISOString() }]);
        return;
    }

    // Pass through to Gemini CLI
    const aiResponse = await runTerminalCommand(cmd, newLogs);
    setLogs(prev => [...prev, { type: 'output', content: aiResponse, timestamp: new Date().toISOString() }]);
  };

  return (
    <div className="flex flex-col h-full bg-black font-mono text-sm">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {logs.map((log, i) => (
          <div key={i} className={`${log.type === 'input' ? 'text-white font-bold' : log.type === 'error' ? 'text-red-500' : 'text-green-400'} whitespace-pre-wrap`}>
            <span className="opacity-50 mr-2 text-xs">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
            {log.type === 'input' && <span className="text-amber-500 mr-2">root@scripture-stream:~#</span>}
            {log.content}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleCommand} className="p-4 bg-gray-900 border-t border-gray-800 flex gap-2">
         <span className="text-amber-500">root@scripture-stream:~#</span>
         <input 
           className="flex-1 bg-transparent border-none outline-none text-white focus:ring-0" 
           value={input}
           onChange={(e) => setInput(e.target.value)}
           autoFocus
         />
      </form>
    </div>
  );
};

export default SettingsDashboard;