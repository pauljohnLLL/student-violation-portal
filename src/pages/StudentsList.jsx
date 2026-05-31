import React from 'react';

export default function StudentsList({ students = [] }) {
  return (
    <div className="p-6 max-w-5xl mx-auto mt-6">
      
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#00338D]">Master List of Enrolled Students</h2>
          <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">
            Total Active Enrollees: {students.length}
          </p>
        </div>
      </div>

      
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
              <th className="p-4 pl-6">Student ID</th>
              <th className="p-4">Full Name</th>
              <th className="p-4">Course / Track</th>
              <th className="p-4 pr-6">Institutional Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {students.length === 0 ? (
              
              <tr>
                <td colSpan="4" className="p-12 text-center text-slate-400 font-bold uppercase tracking-wider text-xs bg-slate-50/30">
                  No student records available in the master registry.
                </td>
              </tr>
            ) : (
              students.map((s) => (
                
                <tr key={s.studentId} className="hover:bg-slate-50/60 transition-colors group">
                  
                  
                  <td className="p-4 pl-6">
                    <span className="font-mono font-bold text-slate-700 bg-slate-50 border border-slate-200/60 group-hover:border-[#00338D]/20 px-2.5 py-1 rounded-md text-[13px] transition-colors">
                      {s.studentId}
                    </span>
                  </td>
                  
                  
                  <td className="p-4 font-bold text-slate-900">
                    {s.name}
                  </td>
                  
                
                  <td className="p-4">
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {s.course}
                    </span>
                  </td>
                  
                 
                  <td className="p-4 pr-6 text-slate-500 font-medium font-sans">
                    {s.email}
                  </td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}