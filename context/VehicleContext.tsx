"use client";
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

export type SystemCondition = 'NORMAL' | 'SUSPICIOUS' | 'KINETIC_THREAT' | 'TOTAL_BREACH';
export type AttackType = 'NONE' | 'DOS' | 'REPLAY' | 'INJECTION';

export interface VehicleData {
  speed: number; brake: number; accelerator: number;
  anomalyScore: number; edgeCPU: number; edgeMemory: number;
  time?: string;
}

export interface LogEntry {
  timestamp: string; message: string; type: 'info' | 'warning' | 'alert';
}

interface VehicleContextProps {
  systemCondition: SystemCondition;
  activeAttack: AttackType;
  isMitigationEnabled: boolean;
  data: VehicleData;
  historicalData: VehicleData[];
  logs: LogEntry[];
  layers: { layer1: boolean; layer2: boolean; layer3: boolean };
  toggleMitigation: () => void;
  triggerDoS: () => void;
  triggerReplay: () => void;
  triggerInjection: () => void;
  resetSystem: () => void;
}

const VehicleContext = createContext<VehicleContextProps | undefined>(undefined);

export const VehicleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [systemCondition, setSystemCondition] = useState<SystemCondition>('NORMAL');
  const [activeAttack, setActiveAttack] = useState<AttackType>('NONE');
  const [isMitigationEnabled, setIsMitigationEnabled] = useState(true);
  const [layers, setLayers] = useState({ layer1: true, layer2: true, layer3: true });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [data, setData] = useState<VehicleData>({
    speed: 65, brake: 0, accelerator: 30, anomalyScore: 0.05, edgeCPU: 12, edgeMemory: 40
  });
  const [historicalData, setHistoricalData] = useState<VehicleData[]>([]);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const addLog = (message: string, type: 'info' | 'warning' | 'alert') => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: true, hour: 'numeric', minute: '2-digit', second: '2-digit' }).toLowerCase();
    setLogs(prev => [{ timestamp, message, type }, ...prev].slice(0, 50));
  };

  const resetSystem = () => {
    setActiveAttack('NONE');
    setSystemCondition('NORMAL');
    setLayers({ layer1: true, layer2: true, layer3: true });
    setData({ speed: 65, brake: 0, accelerator: 30, anomalyScore: 0.05, edgeCPU: 12, edgeMemory: 40 });
    addLog("System manually recovered. Monitoring traffic...", "info");
  };

  // Trigger functions with automatic reset to prevent state overlap
  const triggerDoS = () => { resetSystem(); setTimeout(() => {
    setActiveAttack('DOS'); setLayers({ layer1: true, layer2: false, layer3: true });
    setSystemCondition('SUSPICIOUS'); addLog("DoS: High-frequency packets on Layer 2.", "warning");
  }, 50); };

  const triggerReplay = () => { resetSystem(); setTimeout(() => {
    setActiveAttack('REPLAY'); setLayers({ layer1: true, layer2: false, layer3: false });
    setSystemCondition('KINETIC_THREAT'); addLog("Replay: Valid context, invalid physics.", "alert");
  }, 50); };

  const triggerInjection = () => { resetSystem(); setTimeout(() => {
    setActiveAttack('INJECTION'); setLayers({ layer1: false, layer2: false, layer3: false });
    setSystemCondition('TOTAL_BREACH'); addLog("Injection: Critical Layer 1 breach.", "alert");
  }, 50); };

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setData(prev => {
        const newData = { ...prev };
        
        // --- LOCAL MITIGATION SIMULATION LOGIC ---
        if (activeAttack === 'DOS') {
          // If mitigated: cap speed at 60. If not: speed fluctuates wildly.
          newData.speed = isMitigationEnabled ? 60 : prev.speed + (Math.random() * 5);
          newData.anomalyScore = isMitigationEnabled ? 0.35 : 0.85;
          newData.edgeCPU = isMitigationEnabled ? 45 : Math.min(100, prev.edgeCPU + 5);
        } 
        else if (activeAttack === 'REPLAY') {
          if (isMitigationEnabled) {
            // Mitigation intercepts malicious brake command
            newData.brake = 0;
            newData.accelerator = 30 + (Math.random() * 2);
            newData.speed = Math.max(30, prev.speed - 2);
            newData.anomalyScore = 0.25;
          } else {
            // Replay mismatch: Brake is 95, but accelerator load is still 65
            newData.brake = 95;
            newData.accelerator = 65;
            newData.speed = 75;
            newData.anomalyScore = 0.92;
          }
        } 
        else if (activeAttack === 'INJECTION') {
          if (isMitigationEnabled) {
            newData.brake = 10;
            newData.accelerator = 20;
            newData.speed = Math.max(0, prev.speed - 2);
            newData.anomalyScore = 0.45;
          } else {
            // Injection: Force full stop
            newData.brake = 100;
            newData.accelerator = 0;
            newData.speed = Math.max(0, prev.speed - 5);
            newData.anomalyScore = 0.99;
          }
        } 
        else {
          // NORMAL DRIVING JITTER
          newData.speed = 65 + (Math.random() - 0.5);
          newData.brake = 0;
          newData.accelerator = 30 + (Math.random() * 2);
          newData.anomalyScore = 0.05 + (Math.random() * 0.02);
          newData.edgeCPU = 12 + Math.random();
        }

        // --- PREVENT OVERFLOW ---
        setHistoricalData(h => [...h.slice(-14), { ...newData, time: new Date().toLocaleTimeString() }]);
        return newData;
      });
    }, 1000);

    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [activeAttack, isMitigationEnabled]);

  return (
    <VehicleContext.Provider value={{ 
      systemCondition, activeAttack, isMitigationEnabled, data, historicalData, logs, layers,
      toggleMitigation: () => {
        const nextState = !isMitigationEnabled;
        setIsMitigationEnabled(nextState);
        addLog(`Mitigation system ${nextState ? 'enabled' : 'disabled'}`, 'warning');
        
        if (nextState && activeAttack !== 'NONE') {
          setTimeout(() => addLog('Active Mitigation: Malicious Command Blocked. Speed Limited to 30km/h', 'alert'), 1000);
          setTimeout(() => addLog('System Recovered in SAFE mode.', 'info'), 3000);
        } else if (!nextState && activeAttack !== 'NONE') {
          setTimeout(() => addLog('ATTACK DETECTED: Rogue Ghost Braking command initiated!', 'alert'), 1000);
        }
      }, 
      triggerDoS, triggerReplay, triggerInjection, resetSystem 
    }}>
      {children}
    </VehicleContext.Provider>
  );
};

export const useVehicle = () => {
  const context = useContext(VehicleContext);
  if (!context) throw new Error("useVehicle must be used within Provider");
  return context;
};