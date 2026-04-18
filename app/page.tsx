"use client";
import Link from 'next/link';
import { Shield, Smartphone, Zap, Server } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12 animate-fade-in">
      <div className="text-center space-y-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800">
          PROJECT SENTINEL AI: <br className="hidden md:block" />
          <span className="text-slate-500">100M+ Lines of Code Security.</span>
        </h1>
        <p className="text-lg text-slate-600">
          Modern vehicles are mobile data centers. Sentinel provides zero-trust continuous monitoring 
          for automotive CAN buses to detect and prevent cyber kinetic attacks in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="p-6 border border-slate-200 rounded-lg hover:shadow-md transition-shadow bg-white flex flex-col items-start gap-4">
          <Zap className="w-8 h-8 text-slate-400" />
          <div>
            <h3 className="font-semibold text-slate-800 text-lg">EV Charging Stations</h3>
            <p className="text-sm text-slate-500 mt-2">
              Public infrastructure can serve as a vector for malicious payloads entering the vehicle network.
            </p>
          </div>
        </div>
        
        <div className="p-6 border border-slate-200 rounded-lg hover:shadow-md transition-shadow bg-white flex flex-col items-start gap-4">
          <Smartphone className="w-8 h-8 text-slate-400" />
          <div>
            <h3 className="font-semibold text-slate-800 text-lg">Companion Apps</h3>
            <p className="text-sm text-slate-500 mt-2">
              Compromised mobile APIs can send rogue remote start, unlock, or diagnostic commands.
            </p>
          </div>
        </div>

        <div className="p-6 border border-slate-200 rounded-lg hover:shadow-md transition-shadow bg-white flex flex-col items-start gap-4">
          <Server className="w-8 h-8 text-slate-400" />
          <div>
            <h3 className="font-semibold text-slate-800 text-lg">Infotainment Units</h3>
            <p className="text-sm text-slate-500 mt-2">
              Cellular connectivity directly bridges external networks to internal subnets bridging the CAN bus.
            </p>
          </div>
        </div>
      </div>

      <div className="pt-8">
        <Link 
          href="/dashboard"
          className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all bg-slate-700 rounded-md hover:bg-slate-800 shadow-sm border border-transparent"
        >
          <Shield className="w-5 h-5 mr-2" />
          START LIVE MONITOR
        </Link>
      </div>
    </div>
  );
}
