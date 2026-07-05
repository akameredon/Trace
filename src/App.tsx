import React, { useState } from 'react';
import { Search, Activity, Database, Smartphone, ShieldCheck, History } from 'lucide-react';
import { TextLogCard } from './components/TextLogCard';
import { TelemetryChart } from './components/TelemetryChart';
import { mockTextLogs, mockSensorData } from './data';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = mockTextLogs.filter(log => 
    log.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.sourceApp.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-royal-950 text-gray-200 font-sans selection:bg-gold-500/30 selection:text-gold-200">
      
      {/* Top Navigation / Header */}
      <header className="sticky top-0 z-10 bg-royal-950/80 backdrop-blur-md border-b border-royal-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/20">
                <Database size={16} className="text-royal-950" />
              </div>
              <span className="font-semibold tracking-wide text-lg text-white">Trace</span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-royal-800 text-[10px] text-gold-400 font-mono tracking-widest uppercase border border-royal-700/50">
                Local Vault
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-xs text-emerald-400/80 space-x-1.5 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
                <ShieldCheck size={14} />
                <span className="font-medium">Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Environment Disclaimer (Since it's a web preview) */}
        <div className="bg-royal-800/30 border border-royal-700/50 rounded-xl p-4 flex items-start space-x-3">
          <Smartphone className="text-gold-400 shrink-0 mt-0.5" size={18} />
          <div>
            <h4 className="text-sm font-medium text-gray-200">Web Dashboard Preview</h4>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              This is a visual preview of the Trace dashboard architecture. Native background logging (clipboard, app usage, accessibility events) requires building and installing a custom Android APK via Android Studio. The data shown below is simulated for UI review.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Feed (Text Logs) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-white flex items-center space-x-2">
                <History size={18} className="text-gold-500" />
                <span>Captured Logs</span>
              </h2>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={14} className="text-gray-500" />
                </div>
                <input
                  type="text"
                  placeholder="Search memory..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-royal-900 border border-royal-800 text-sm rounded-lg pl-9 pr-4 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gold-500/50 focus:border-gold-500/50 w-64 transition-all"
                />
              </div>
            </div>

            <div className="space-y-4">
              {filteredLogs.map(log => (
                <TextLogCard key={log.id} log={log} />
              ))}
              
              {filteredLogs.length === 0 && (
                <div className="text-center py-12 text-gray-500 text-sm">
                  No logs found matching your search.
                </div>
              )}
            </div>
          </div>

          {/* Sidebar (Telemetry) */}
          <div className="space-y-6">
            <h2 className="text-lg font-medium text-white flex items-center space-x-2">
              <Activity size={18} className="text-gold-500" />
              <span>System Telemetry</span>
            </h2>
            
            <TelemetryChart data={mockSensorData} />

            {/* Quick Stats Widget */}
            <div className="bg-royal-900/50 border border-royal-800 rounded-xl p-5 backdrop-blur-sm">
              <h3 className="font-medium text-gray-200 text-sm mb-4">Daily Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">App Switches</span>
                  <span className="text-sm font-mono text-gray-300">142</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Clipboard Events</span>
                  <span className="text-sm font-mono text-gray-300">38</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Motion State</span>
                  <span className="text-sm text-gold-400 font-medium">Stationary</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
