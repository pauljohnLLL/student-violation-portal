import React, { useState } from 'react';


const BADGE_THEMES = {
  '1st Minor': 'bg-amber-50 text-amber-600 border border-amber-200',
  '2nd Minor': 'bg-orange-50 text-orange-600 border border-orange-200',
  '3rd Minor (Guidance)': 'bg-rose-50 text-rose-600 border border-rose-200',
  'Suspension Pending': 'bg-red-50 text-red-600 border border-red-200',
  'Reported to Guidance office': 'bg-slate-50 text-slate-500 border border-slate-200/80 font-medium normal-case'
};

export default function StudentLookup({ students, violations, suspensions = [] }) {
  const [searchId, setSearchId] = useState('');
  const [foundStudent, setFoundStudent] = useState(null);
  const [studentHistory, setStudentHistory] = useState([]);

  const handleLookup = (e) => {
    e.preventDefault();
    const cleanId = searchId.trim();
    const student = students.find(s => s.studentId === cleanId);
    
    if (student) {
      setFoundStudent(student);
      const history = violations.filter(v => v.studentId === cleanId);
      setStudentHistory(history);
    } else {
      setFoundStudent(null);
      setStudentHistory([]);
      alert("No student found with that ID");
    }
  };

  
  const currentSuspension = foundStudent
    ? suspensions.find(s => s.studentId === foundStudent.studentId)
    : null;

  return (
    <div className="p-6 max-w-4xl mx-auto mt-6">
      
      <h2 className="text-xl font-bold text-[#00338D] mb-6">Student Violation History Lookup</h2>
      
      <form onSubmit={handleLookup} className="flex gap-3 mb-8">
        <input
          type="text"
          placeholder="Enter Student ID (e.g., 02000352033)"
          className="rounded-xl border border-slate-300 px-4 py-3 w-full max-w-md focus:border-[#00338D] focus:ring-2 focus:ring-[#00338D]/10 outline-none text-sm bg-slate-50/50 transition"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          required
        />
        <button 
          type="submit" 
          className="bg-[#00338D] hover:bg-[#002266] text-white font-bold px-6 py-3 rounded-xl text-sm tracking-wide shadow-xs transition cursor-pointer"
        >
          Search
        </button>
      </form>

      {foundStudent && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6 animate-fade-in">
          
          
          <div className="mb-2">
            {currentSuspension ? (
              <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase text-rose-700 tracking-widest block">⚠️ SECURITY BREACH BLOCK</span>
                  <p className="text-sm font-bold text-rose-600">PASS ISSUANCE BLOCKED — STUDENT IS FORMALLY SUSPENDED</p>
                </div>
                <div className="bg-white border border-rose-200 rounded-lg px-3 py-1.5 text-right">
                  <span className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider">Duration Breakdown</span>
                  <span className="text-xs font-bold text-slate-700 font-mono">{currentSuspension.duration} ({currentSuspension.startDate})</span>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                <span className="text-[10px] font-black uppercase text-emerald-700 tracking-widest block">✓ CAMPUS SECURITY ACCOUNT STATUS</span>
                <p className="text-sm font-bold text-emerald-600">PASS ISSUANCE CLEAR — Student account is in good operational standing.</p>
              </div>
            )}
          </div>

         
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-100 pb-6">
            <div>
              <label className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 block">Full Name</label>
              <p className="text-lg font-bold text-slate-900">{foundStudent.name}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 block">Student ID Number</label>
              <p className="text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200/60 inline-block px-2.5 py-1 rounded-md mt-0.5 font-mono">
                {foundStudent.studentId}
              </p>
            </div>
            <div>
              <label className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 block">Course / Track</label>
              <p className="text-lg font-semibold text-slate-800">{foundStudent.course}</p>
            </div>
          </div>
          
         
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Recorded Infractions Log ({studentHistory.length})
            </h3>
            
            {studentHistory.length === 0 ? (
              <div className="text-sm text-emerald-600 font-bold bg-emerald-50/60 border border-emerald-100 p-4 rounded-xl flex items-center gap-2">
                <span>🎉</span> Clean Record! No active violations registered for this current semester term.
              </div>
            ) : (
              <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <th className="p-4">Violation Details</th>
                      <th className="p-4">Date Documented</th>
                      <th className="p-4 text-right">Severity / State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {studentHistory.map(v => (
                      <tr key={v.id} className="hover:bg-slate-50/50 transition">
                        <td className="p-4">
                          <p className="font-bold text-slate-800">{v.type}</p>
                        </td>
                        <td className="p-4 text-slate-500 font-medium">
                          {v.date}
                        </td>
                        <td className="p-4 text-right">
                          
                          <span className={`text-[11px] px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider ${
                            BADGE_THEMES[v.level] || 'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}>
                            {v.level}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}