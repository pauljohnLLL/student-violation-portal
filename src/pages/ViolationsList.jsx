import React from 'react';


const BADGE_THEMES = {
  '1st Minor': 'bg-amber-50 text-amber-700 border-amber-200',
  '2nd Minor': 'bg-orange-50 text-orange-700 border-orange-200',
  '3rd Minor (Guidance)': 'bg-rose-50 text-rose-700 border-rose-200',
  'Suspension Pending': 'bg-red-50 text-red-700 border-red-200',
  'Reported to Guidance office': 'bg-slate-50 text-slate-500 border-slate-200/80 font-medium normal-case'
};

export default function ViolationsList({ violations = [] }) {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      
      
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Campus Infractions Log</h1>
          <p className="text-sm text-slate-500">Active monitoring console for behavior status verification.</p>
        </div>
      </div>

      
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="p-4 pl-6">Student ID</th>
                <th className="p-4">Full Name</th>
                <th className="p-4">Violation Group</th>
                <th className="p-4">Date Recorded</th>
                <th className="p-4 pr-6 text-center">Severity / State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 text-sm text-slate-700">
              {violations.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-12 text-center text-slate-400 font-medium bg-slate-50/10">
                    🎉 Log clear. No recorded active context infractions found for this term.
                  </td>
                </tr>
              ) : (
                violations.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    
                   
                    <td className="p-4 pl-6 font-mono font-bold text-[#00338D] text-[13px]">
                      {item.studentId}
                    </td>
                    
                    
                    <td className="p-4 font-bold text-slate-900">
                      {item.name}
                    </td>
                    
                   
                    <td className="p-4 text-slate-600 font-medium">
                      {item.type}
                    </td>
                    
                  
                    <td className="p-4 text-slate-400 font-medium">
                      {item.date}
                    </td>
                    
                    
                    <td className="p-4 pr-6 text-center">
                      <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-bold uppercase tracking-wide shadow-2xs transition-all ${
                        BADGE_THEMES[item.level] || 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        {item.level}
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