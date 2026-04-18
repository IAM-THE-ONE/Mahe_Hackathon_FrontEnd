"use client";

import { useVehicle } from '@/context/VehicleContext';
import { ArrowRight, Cpu, Network } from 'lucide-react';
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function Analysis() {
  const { systemCondition, activeAttack, historicalData, data } = useVehicle();
  const isAttackActive = activeAttack !== 'NONE';
  const isTwinMismatch = systemCondition === 'KINETIC_THREAT' || systemCondition === 'TOTAL_BREACH';

  // Format data for chart (Brake Pressure vs Engine Load)
  const chartData = historicalData.map((d, i) => {
    // Determine if this data point is part of a physics mismatch 
    // Mismatch occurs when Brake is high but Engine isn't dropping (e.g. DoS or Replay simulated attack effect)
    const isMismatchPoint = isTwinMismatch && d.brake > 60 && d.accelerator > 40;
    
    return {
      time: i,
      actualBrake: d.brake,
      engineLoad: d.accelerator,
      // Array format [bottom, top] for Area chart shading!
      mismatchArea: isMismatchPoint ? [d.accelerator, d.brake] : undefined
    };
  });

  return (
    <div className="space-y-8 animate-fade-in bg-white text-slate-800">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Threat & Validation Analysis</h1>
        <p className="text-sm text-slate-500">AI-driven anomaly detection and Digital Twin physical validation</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attack Path */}
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="font-semibold text-slate-800 mb-6 uppercase tracking-wider text-xs">Attack Vector Flow</h3>
          <div className="flex items-center justify-between mt-8 relative">
            <div className={`flex flex-col items-center p-4 bg-slate-50 rounded-lg border w-28 ${isAttackActive ? 'border-red-200' : 'border-slate-200'}`}>
              <Network className="w-8 h-8 text-slate-400 mb-2" />
              <span className="text-xs font-medium text-slate-600 text-center">External Node</span>
            </div>
            
            <ArrowRight className={`w-6 h-6 ${isAttackActive ? 'text-red-400 animate-pulse' : 'text-slate-300'}`} />

            <div className={`flex flex-col items-center p-4 rounded-lg border w-28 ${isAttackActive ? 'border-slate-400 glow-attack bg-white' : 'bg-slate-50 border-slate-200'}`}>
              <Network className="w-8 h-8 text-slate-600 mb-2" />
              <span className="text-xs font-medium text-slate-800 text-center uppercase">CAN Bus</span>
            </div>

            <ArrowRight className={`w-6 h-6 ${isAttackActive ? 'text-slate-400 animate-pulse' : 'text-slate-300'}`} />

            <div className={`flex flex-col items-center p-4 bg-slate-50 rounded-lg border w-28 ${isAttackActive ? 'border-red-500 bg-red-50' : 'border-slate-200'}`}>
              <Cpu className="w-8 h-8 text-slate-400 mb-2" />
              <span className="text-xs font-medium text-slate-600 text-center">Target ECU</span>
            </div>
          </div>
        </div>

        {/* AI Model Output */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-center">
          <h3 className="font-semibold text-slate-800 mb-4 uppercase tracking-wider text-xs">Layer 2: AI Anomaly Diagnostics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-sm text-slate-500">Statistical Anomaly Score</span>
              <span className={`text-2xl font-bold ${data.anomalyScore > 0.8 ? 'text-amber-500' : 'text-slate-700'}`}>
                {data.anomalyScore.toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-sm text-slate-500">Detector Threshold</span>
              <span className="text-sm font-medium text-slate-700">0.840</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-slate-500">Status</span>
              <span className={`text-sm font-bold ${data.anomalyScore > 0.8 ? 'text-amber-500 uppercase' : 'text-emerald-500'}`}>
                {data.anomalyScore > 0.8 ? 'DIVERGENCE DETECTED' : 'NOMINAL'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Validation Graph */}
      <div className={`bg-white border rounded-lg p-6 transition-all duration-300 ${isTwinMismatch ? 'border-slate-400 glow-attack' : 'border-slate-200'}`}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-xs">
            Layer 3: Digital Twin Physics Comparison
          </h3>
          {isTwinMismatch && (
            <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded animate-pulse">
              ⚠️ DIGITAL TWIN MISMATCH LOGIC VALIDATED
            </span>
          )}
        </div>
        
        <div className="h-80 w-full relative">
          {/* Mismatch Overlay Warning */}
          {isTwinMismatch && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <h1 className="text-4xl md:text-6xl font-black text-slate-300 opacity-30 select-none uppercase tracking-widest text-center" style={{ textShadow: '0 0 20px #94a3b8' }}>
                DIGITAL TWIN MISMATCH
              </h1>
            </div>
          )}

          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" hide />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', background: 'white' }}
                labelStyle={{ display: 'none' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              
              {/* Highlight Area for Mismatch */}
              <Area 
                type="monotone" 
                dataKey="mismatchArea" 
                name="Physics Discrepancy" 
                stroke="none" 
                fill="#cbd5e1" // Grey Neon Glow equivalent fill
                fillOpacity={0.6} 
                isAnimationActive={false} 
              />

              <Line 
                type="monotone" 
                dataKey="engineLoad" 
                name="Engine Load / Physics" 
                stroke="#94a3b8" 
                strokeWidth={2}
                dot={false}
              />
              
              <Line 
                type="monotone" 
                dataKey="actualBrake" 
                name="Brake Pressure Input" 
                stroke={isTwinMismatch ? "#f43f5e" : "#10b981"} 
                strokeWidth={isTwinMismatch ? 3 : 2}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
