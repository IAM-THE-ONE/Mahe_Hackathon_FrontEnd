"use client";

import { useVehicle } from '@/context/VehicleContext';
import { ShieldAlert, ShieldCheck, Shield, Activity, XCircle, CheckCircle2, Zap, RotateCcw, Crosshair, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const { 
    systemCondition,
    activeAttack,
    layers,
    data, 
    isMitigationEnabled, 
    toggleMitigation, 
    triggerDoS,
    triggerReplay,
    triggerInjection
  } = useVehicle();

  // Status Presentation Logic
  let statusColor = 'text-emerald-500';
  let statusBg = 'bg-white border-slate-200';
  let StatusIcon = ShieldCheck;
  let statusText = 'SAFE & SECURE';
  let subStatusText = 'All systems operating within physical parameters.';

  if (systemCondition === 'SUSPICIOUS') {
    statusColor = 'text-amber-500';
    statusBg = 'bg-amber-50 border-amber-200';
    StatusIcon = ShieldAlert;
    statusText = 'SUSPICIOUS / ANOMALOUS';
    subStatusText = 'Warning: System Anomaly. Performance limited for safety.';
  } else if (systemCondition === 'KINETIC_THREAT') {
    statusColor = 'text-red-500';
    statusBg = 'bg-white border-red-200 glow-attack';
    StatusIcon = ShieldAlert;
    statusText = 'KINETIC / PHYSICAL THREAT';
    subStatusText = 'Critical Mismatch Detected. Engaging Safe Mode (30mph limit) & Packet Dropping.';
  } else if (systemCondition === 'TOTAL_BREACH') {
    statusColor = 'text-red-600';
    statusBg = 'bg-red-50 border-red-300 glow-attack';
    StatusIcon = ShieldAlert;
    statusText = 'TOTAL BREACH';
    subStatusText = 'Emergency: Multi-layer breach. Deploying full countermeasures (Lockdown).';
  }

  // Value formatting
  const formatVal = (val: number) => val.toFixed(1);

  const getLayerIcon = (passed: boolean) => 
    passed ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <XCircle className="w-5 h-5 text-red-500 animate-pulse" />;
  
  const getLayerClass = (passed: boolean) =>
    passed ? "bg-slate-50 border-slate-200" : "bg-red-50 border-red-200 glow-attack";

  return (
    <div className="space-y-8 animate-fade-in bg-white text-slate-800">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Command Center</h1>
          <p className="text-sm text-slate-500">Live Telemetry & Advanced Mitigation</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={toggleMitigation}
            className={`px-4 py-2 border rounded-md text-sm font-semibold transition-colors flex items-center ${
              isMitigationEnabled 
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' 
                : 'border-slate-300 bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            <Shield className="w-4 h-4 mr-2" />
            {isMitigationEnabled ? 'DISABLE MITIGATION' : 'ENABLE MITIGATION'}
          </button>
        </div>
      </div>

      {/* Attack Simulator Tools */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
        <h3 className="text-xs font-bold text-slate-500 tracking-wider uppercase mb-3 text-center">Threat Simulation Engine</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={triggerDoS}
            className="px-4 py-2 border border-slate-300 rounded-md text-sm font-semibold text-slate-600 hover:bg-amber-50 hover:text-amber-600 transition-colors flex items-center"
            disabled={activeAttack !== 'NONE'}
          >
            <Zap className="w-4 h-4 mr-2" />
            DoS ATTACK
          </button>
          <button 
            onClick={triggerReplay}
            className="px-4 py-2 border border-slate-300 rounded-md text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors flex items-center"
            disabled={activeAttack !== 'NONE'}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            REPLAY ATTACK
          </button>
          <button 
            onClick={triggerInjection}
            className="px-4 py-2 border border-slate-300 rounded-md text-sm font-semibold text-white bg-slate-800 hover:bg-black transition-colors flex items-center"
            disabled={activeAttack !== 'NONE'}
          >
            <Crosshair className="w-4 h-4 mr-2" />
            INJECTION ATTACK
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Status Center */}
        <div className={`col-span-1 lg:col-span-3 rounded-lg border p-8 flex flex-col items-center justify-center transition-all ${statusBg}`}>
          <StatusIcon className={`w-16 h-16 ${statusColor} mb-4`} />
          <h2 className={`text-3xl font-black ${statusColor} tracking-tight mb-2 text-center`}>
            {statusText}
          </h2>
          <p className="font-semibold text-slate-600 bg-white/50 px-4 py-2 rounded-md">
            {subStatusText}
          </p>
        </div>

        {/* 3-Layer Decision Chain */}
        <div className="col-span-1 lg:col-span-3 bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="font-bold text-slate-800 tracking-wider text-sm flex items-center mb-6 uppercase">
            <Activity className="w-5 h-5 mr-2 text-slate-400" />
            The Decision Chain (3-Layer Logic Gate)
          </h3>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 w-full">
            
            {/* Layer 1 */}
            <div className={`flex flex-col items-center justify-center p-4 border rounded-lg w-full md:w-1/3 transition-colors ${getLayerClass(layers.layer1)}`}>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Layer 1</span>
                {getLayerIcon(layers.layer1)}
              </div>
              <span className="font-bold text-slate-700 text-center text-sm">ECU Auth (Zero Trust)</span>
            </div>

            <ArrowRight className="w-6 h-6 text-slate-300 hidden md:block" />

            {/* Layer 2 */}
            <div className={`flex flex-col items-center justify-center p-4 border rounded-lg w-full md:w-1/3 transition-colors ${getLayerClass(layers.layer2)}`}>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Layer 2</span>
                {getLayerIcon(layers.layer2)}
              </div>
              <span className="font-bold text-slate-700 text-center text-sm">AI Statistics</span>
            </div>

            <ArrowRight className="w-6 h-6 text-slate-300 hidden md:block" />

            {/* Layer 3 */}
            <div className={`flex flex-col items-center justify-center p-4 border rounded-lg w-full md:w-1/3 transition-colors ${getLayerClass(layers.layer3)}`}>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Layer 3</span>
                {getLayerIcon(layers.layer3)}
              </div>
              <span className="font-bold text-slate-700 text-center text-sm">Digital Twin Physics</span>
            </div>

          </div>
        </div>

        {/* Live Data Grid */}
        <div className="col-span-1 lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Speed (mph)', value: formatVal(data.speed) },
            { label: 'Brake Pressure %', value: formatVal(data.brake), highlight: activeAttack !== 'NONE' && data.brake > 50 },
            { label: 'Engine Load %', value: formatVal(data.accelerator) },
            { label: 'AI Anomaly', value: data.anomalyScore.toFixed(2), highlight: data.anomalyScore > 0.8 }
          ].map((item, i) => (
            <div 
              key={i} 
              className={`p-6 bg-white border rounded-lg flex flex-col justify-center space-y-2 transition-all ${
                item.highlight ? 'border-amber-400 bg-amber-50' : 'border-slate-200'
              }`}
            >
              <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">{item.label}</span>
              <span className={`text-3xl font-bold ${item.highlight ? 'text-amber-600' : 'text-slate-800'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
