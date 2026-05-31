import React, { useState } from 'react';

export default function SemesterReset({ onReset }) {
  const [confirm, setConfirm] = useState(false);
  const [typedPhrase, setTypedPhrase] = useState('');
  const safetyPhrase = "RESET MASTER DATA";

  const handleExecuteReset = () => {
    if (typedPhrase.trim().toUpperCase() !== safetyPhrase) {
      alert("Verification mismatch. Please type the confirmation phrase exactly.");
      return;
    }

    
    if (confirm("🚨 CRITICAL WARNING: You are about to wipe the operational database. This clears all active minor infractions, guidance referrals, and logged campus suspensions. Proceed?")) {
      onReset();
      
      setConfirm(false);
      setTypedPhrase('');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto text-center mt-12">
      <div className="bg-white border border-rose-200 rounded-2xl p-8 shadow-sm space-y-6">
        
        
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            End of Semester Master Reset
          </h2>
          <p className="text-xs font-bold text-rose-600 uppercase tracking-wider mt-1">
            System Maintenance Action Panel
          </p>
        </div>

        
        <p className="text-xs font-medium text-slate-400 leading-relaxed max-w-md mx-auto">
          Executing this command will <span className="font-bold text-slate-800">permanently flush and clear</span> all infraction 
          data logs, pending guidance tracking sheets, and campus suspension logs 
          across the system workspace. This step is irreversible.
        </p>

        {!confirm ? (
          <div className="pt-2">
            <button 
              onClick={() => setConfirm(true)}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition shadow-2xs cursor-pointer"
            >
              Initialize Clear Database Sequence
            </button>
          </div>
        ) : (
          
          <div className="bg-rose-50/40 border border-rose-200 p-5 rounded-xl space-y-4 animate-fade-in text-left">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-wide text-rose-800">
                Are you absolutely sure you want to clear all system records?
              </p>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mt-3 mb-1.5 tracking-wider">
                Type <span className="font-mono text-rose-700 font-bold select-all select-none">{safetyPhrase}</span> to confirm authorization:
              </label>
            </div>

            <input 
              type="text"
              placeholder="Awaiting phrase verification block..."
              className="w-full text-center font-mono font-bold tracking-wider uppercase border border-slate-300 bg-white rounded-xl p-2.5 text-xs focus:border-rose-600 outline-none transition"
              value={typedPhrase}
              onChange={(e) => setTypedPhrase(e.target.value)}
            />

            <div className="flex justify-center gap-3 pt-1">
              <button 
                onClick={handleExecuteReset}
                disabled={typedPhrase.trim().toUpperCase() !== safetyPhrase}
                className={`text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg shadow-2xs transition ${
                  typedPhrase.trim().toUpperCase() === safetyPhrase
                    ? 'bg-rose-700 hover:bg-rose-800 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                Yes, Delete All Data
              </button>
              <button 
                onClick={() => {
                  setConfirm(false);
                  setTypedPhrase('');
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition cursor-pointer"
              >
                Cancel Action
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}