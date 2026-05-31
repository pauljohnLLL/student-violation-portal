import React from 'react';

export default function GuidancePending({ list, onComplete }) {
  return (
    <div className="p-6 max-w-4xl mx-auto mt-6">
      
      
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#00338D]">Guidance Office Referrals</h2>
        <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">
          Pending active calls required to evaluate behavioral rehabilitation tracks
        </p>
      </div>

      
      {list.length === 0 ? (
        <div className="bg-white border border-slate-200 p-12 text-center rounded-2xl text-slate-400 text-sm font-bold uppercase tracking-wider shadow-xs">
          🎉 Excellent! No pending guidance call appointments left this semester.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
                <th className="p-4 pl-6">Student ID</th>
                <th className="p-4">Student Name</th>
                <th className="p-4">Referral Reason</th>
                <th className="p-4 pr-6 text-right">Administrative Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {list.map((g) => (
                <tr key={g.id} className="hover:bg-slate-50/60 transition-colors group">
                  
                  
                  <td className="p-4 pl-6">
                    <span className="font-mono font-bold text-slate-700 bg-slate-50 border border-slate-200/60 group-hover:border-[#00338D]/20 px-2.5 py-1 rounded-md text-[13px] transition-colors">
                      {g.studentId}
                    </span>
                  </td>
                  
                  
                  <td className="p-4 font-bold text-slate-900">
                    {g.name}
                  </td>
                  
                  
                  <td className="p-4">
                    <span className="bg-amber-50 border border-amber-200/70 text-amber-700 text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-lg">
                      {g.reason}
                    </span>
                  </td>
                  
                  
                  <td className="p-4 pr-6 text-right">
                    <button 
                      onClick={() => onComplete(g.id)} 
                      className="bg-[#00338D] hover:bg-[#002266] text-white font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-lg transition shadow-2xs"
                    >
                      Clear Case
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}