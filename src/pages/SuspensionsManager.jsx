import React, { useState } from 'react';

export default function SuspensionsManager({ suspensions = [], students = [], onAdd }) {
  const [studentId, setStudentId] = useState('');
  const [reason, setReason] = useState('');
  const [duration, setDuration] = useState('3 Days');

  const handleAdd = (e) => {
    e.preventDefault();
    const cleanId = studentId.trim();

    
    const match = students.find(s => s.studentId === cleanId);
    if (!match) {
      alert("Student ID error. Please verify the identifier exists in the records.");
      return;
    }

    
    const isAlreadySuspended = suspensions.some(s => s.studentId === cleanId);
    if (isAlreadySuspended) {
      alert(`Operation Blocked: ${match.name} (${cleanId}) is already listed on the active campus suspension log.`);
      return;
    }

    
    onAdd({
      id: Date.now(),
      studentId: match.studentId,
      name: match.name,
      reason: reason.trim(),
      duration,
      startDate: new Date().toISOString().split('T')[0]
    });

    alert(`Success: Formal suspension record enforced for ${match.name}.`);

    
    setStudentId('');
    setReason('');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm h-fit">
        <h3 className="font-bold text-lg text-[#00338D] mb-4">
          Issue New Suspension
        </h3>
        
        <form onSubmit={handleAdd} className="space-y-4 text-sm">
          
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Student ID
            </label>
            <input 
              type="text" 
              required 
              placeholder="e.g., 02000352035"
              className="w-full border border-slate-300 rounded-xl p-2.5 focus:border-[#00338D] focus:ring-2 focus:ring-[#00338D]/10 bg-slate-50/50 outline-none text-sm transition"
              value={studentId} 
              onChange={e => setStudentId(e.target.value)}
            />
          </div>

          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Justification / Offense
            </label>
            <input 
              type="text" 
              required 
              placeholder="e.g., Vandalism / Property Damage"
              className="w-full border border-slate-300 rounded-xl p-2.5 focus:border-[#00338D] focus:ring-2 focus:ring-[#00338D]/10 bg-slate-50/50 outline-none text-sm transition"
              value={reason} 
              onChange={e => setReason(e.target.value)}
            />
          </div>

          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Duration Period
            </label>
            <select 
              className="w-full border border-slate-300 rounded-xl p-2.5 bg-white border-r-8 border-transparent focus:border-[#00338D] focus:ring-2 focus:ring-[#00338D]/10 outline-none text-sm transition cursor-pointer font-medium text-slate-700" 
              value={duration} 
              onChange={e => setDuration(e.target.value)}
            >
              <option value="3 Days">3 Days Out</option>
              <option value="5 Days">5 Days Out</option>
              <option value="2 Weeks">2 Weeks Mandate</option>
            </select>
          </div>

          
          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-2xs cursor-pointer"
            >
              Execute Suspension
            </button>
          </div>
        </form>
      </div>

      
      <div className="lg:col-span-2">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-[#00338D]">Active Campus Suspension Log</h2>
          <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">
            Administratively logged status actions
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="p-4 pl-6">Student ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Reason</th>
                <th className="p-4 pr-6 text-right">Term Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {suspensions.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-slate-400 font-bold uppercase tracking-wider text-xs bg-slate-50/30">
                    No active student suspensions enforced on campus.
                  </td>
                </tr>
              ) : (
                suspensions.map(s => (
                 
                  <tr key={s.id} className="hover:bg-slate-50/60 transition-colors group">
                    
                    <td className="p-4 pl-6">
                      <span className="font-mono font-bold text-slate-700 bg-slate-50 border border-slate-200/60 group-hover:border-[#00338D]/20 px-2.5 py-1 rounded-md text-[13px] transition-colors">
                        {s.studentId}
                      </span>
                    </td>
                    
                    <td className="p-4 font-bold text-slate-900">
                      {s.name}
                    </td>
                    
                    <td className="p-4 text-slate-600 font-medium">
                      {s.reason}
                    </td>
                    
                    <td className="p-4 pr-6 text-right">
                      <span className="bg-rose-50 border border-rose-200/60 text-rose-700 font-bold px-2.5 py-1 rounded-lg text-[11px] uppercase tracking-wider">
                        {s.duration}
                      </span>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}