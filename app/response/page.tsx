"use client";
import { useVehicle } from '@/context/VehicleContext';
import { ShieldCheck, ShieldAlert, Cpu, HardDrive, RotateCcw } from 'lucide-react';

export default function ResponseLogs() {
  const { logs, activeAttack, resetSystem, systemCondition, isMitigationEnabled, data } = useVehicle();

  // Determine state
  let vehicleStateText = 'NORMAL OPERATION';
  let StateIcon = ShieldCheck;
  let stateColor = 'text-slate-800';
  let iconColor = 'text-slate-800';
  
  if (systemCondition === 'TOTAL_BREACH') {
    vehicleStateText = 'TOTAL BREACH';
    StateIcon = ShieldAlert;
    stateColor = 'text-red-600';
    iconColor = 'text-red-600';
  } else if (systemCondition === 'KINETIC_THREAT') {
    vehicleStateText = 'KINETIC THREAT';
    StateIcon = ShieldAlert;
    stateColor = 'text-red-500';
    iconColor = 'text-red-500';
  } else if (systemCondition === 'SUSPICIOUS') {
    vehicleStateText = 'SUSPICIOUS';
    StateIcon = ShieldAlert;
    stateColor = 'text-amber-500';
    iconColor = 'text-amber-500';
  }

  // Determine active countermeasures
  let counterMeasuresText = 'No active threats. System operating normally.';
  if (activeAttack !== 'NONE') {
    if (isMitigationEnabled) {
      if (activeAttack === 'DOS') counterMeasuresText = 'Traffic shaping applied. Speed capped at 60mph.';
      else if (activeAttack === 'REPLAY') counterMeasuresText = 'Active Mitigation: Malicious Command Blocked. Speed Limited to 30km/h';
      else if (activeAttack === 'INJECTION') counterMeasuresText = 'Emergency Lockdown. Full system override disabled.';
    } else {
      counterMeasuresText = 'WARNING: COUNTERMEASURES OFFLINE. System Vulnerable.';
    }
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6 bg-white min-h-screen">
      <div className="flex justify-between items-center pb-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Response & System Logs</h1>
          <p className="text-sm text-slate-500">Active countermeasures and edge performance metrics</p>
        </div>
        <button 
          onClick={resetSystem}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-all font-bold text-xs"
        >
          <RotateCcw size={14} /> RESET LOGS & SYSTEM
        </button>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          {/* Vehicle State Card */}
          <div className="p-8 bg-white border border-slate-100 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] flex flex-col items-center justify-center text-center">
            <StateIcon className={`w-14 h-14 mb-4 ${iconColor}`} />
            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-2">Vehicle State</span>
            <span className={`text-xl font-extrabold tracking-wide ${stateColor}`}>{vehicleStateText}</span>
          </div>

          {/* Active Countermeasures Card */}
          <div className="p-6 bg-white border border-slate-100 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)]">
            <h3 className="text-xs font-extrabold text-slate-700 tracking-widest uppercase mb-4">Active Countermeasures</h3>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-slate-400 mt-1.5 flex-shrink-0" />
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                {counterMeasuresText}
              </p>
            </div>
          </div>

          {/* Edge Metrics Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-[#1e293b] rounded-xl shadow-md flex flex-col items-center justify-center text-center">
              <Cpu className="w-6 h-6 text-slate-400 mb-3" />
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-2">Edge CPU</span>
              <span className="text-2xl font-bold text-white">{data.edgeCPU.toFixed(1)}%</span>
            </div>
            <div className="p-6 bg-[#1e293b] rounded-xl shadow-md flex flex-col items-center justify-center text-center">
              <HardDrive className="w-6 h-6 text-slate-400 mb-3" />
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-2">Edge Mem</span>
              <span className="text-2xl font-bold text-white">{data.edgeMemory.toFixed(0)}MB</span>
            </div>
          </div>
        </div>

        {/* Right Column: Terminal Logs */}
        <div className="w-full lg:w-2/3 bg-[#0f172a] rounded-xl shadow-xl overflow-hidden flex flex-col border border-slate-800">
          <div className="px-4 py-3 bg-[#1e293b] border-b border-slate-700/50 flex items-center">
            <span className="text-xs font-mono text-slate-300 font-medium">{'>_ sentinel-syslog-daemon'}</span>
          </div>
          <div className="p-6 font-mono text-sm overflow-y-auto h-[500px] flex flex-col-reverse">
             <div className="space-y-3">
               {logs && logs.length > 0 ? (
                  // Display from bottom to top so newest is at bottom.
                  logs.slice().reverse().map((log, index) => {
                    let textColor = 'text-slate-300';
                    if (log.type === 'alert') textColor = 'text-red-400';
                    else if (log.type === 'warning') textColor = 'text-amber-400';

                    // Specific phrasing colors to match screenshot exactly
                    if (log.message.includes('ATTACK DETECTED') || log.message.includes('Active Mitigation')) {
                      textColor = 'text-red-400 font-semibold';
                    } else if (log.message.includes('Mitigation system')) {
                      textColor = 'text-amber-400';
                    } else if (log.message.includes('Recovered')) {
                      textColor = 'text-slate-300';
                    }

                    return (
                      <div key={index} className="flex gap-4 items-start animate-fade-in text-sm drop-shadow-sm">
                        <span className="text-slate-500 whitespace-nowrap flex-shrink-0">[{log.timestamp}]</span>
                        <span className={textColor}>{log.message}</span>
                      </div>
                    )
                  })
               ) : (
                  <div className="text-slate-500 italic">... waiting for system events ...</div>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}