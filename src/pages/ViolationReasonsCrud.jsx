import React, { useState } from 'react';

export default function ViolationReasonsCrud({ reasons = [], onAdd, onDelete }) {
  const [newReason, setNewReason] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedReason = newReason.trim();

    if (!formattedReason) return;

    
    const isDuplicate = reasons.some(
      (r) => r.toLowerCase() === formattedReason.toLowerCase()
    );

    if (isDuplicate) {
      alert(`Validation Error: The violation category "${formattedReason}" already exists inside your active groups.`);
      return;
    }

    
    onAdd(formattedReason);
    setNewReason('');
  };

  return (
    <div className="p-6 max-w-2xl mx-auto mt-6">
      
      
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#00338D]">Violation Category Manager</h2>
        <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">
          System Configuration & Data Droplist Administration
        </p>
      </div>
      
     
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Create New Infraction Category Tag
        </p>
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input 
            type="text" 
            placeholder="Add New Violation Reason (e.g., Dress Code Violation)"
            className="border border-slate-300 rounded-xl px-4 py-3 w-full outline-none focus:border-[#00338D] focus:ring-2 focus:ring-[#00338D]/10 text-sm bg-slate-50/50 transition"
            value={newReason}
            onChange={e => setNewReason(e.target.value)}
            required
          />
          <button 
            type="submit" 
            className="bg-[#00338D] hover:bg-[#002266] text-white font-bold px-6 py-3 rounded-xl text-sm tracking-wide shadow-sm transition shrink-0 cursor-pointer"
          >
            Add Tag
          </button>
        </form>
      </div>

      
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Active Registered Violation Groups ({reasons.length})
          </p>
        </div>
        
        {reasons.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs font-bold uppercase tracking-wider bg-slate-50/20">
            No active categories defined. Form inputs will render empty.
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {reasons.map((r) => (
              
              <li key={r} className="px-6 py-4 flex justify-between items-center text-sm transition-colors hover:bg-slate-50/50 group">
                
               
                <span className="font-bold text-slate-800 tracking-wide">
                  {r}
                </span>
                
                
                <button 
                  onClick={() => onDelete(r)} 
                  className="text-rose-600 bg-rose-50 border border-rose-200/60 hover:bg-rose-100/80 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition cursor-pointer"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}