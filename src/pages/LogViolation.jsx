import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LogViolation({ students, reasons, violations, onLog }) {
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState('');
  const [type, setType] = useState(reasons[0] || '');
  const [level, setLevel] = useState('1st Minor');
  const [matchedStudentName, setMatchedStudentName] = useState('');

  useEffect(() => {
    const targetStudent = students.find(s => s.studentId === studentId.trim());
    
    if (targetStudent) {
      setMatchedStudentName(targetStudent.name);
      
      
      const previousMinorsCount = violations.filter(v => {
        if (v.studentId !== targetStudent.studentId) return false;
        const normalizedLevel = v.level.toLowerCase();
        return normalizedLevel.includes('minor') || normalizedLevel.includes('guidance office');
      }).length;

      
      if (previousMinorsCount === 0) {
        setLevel('1st Minor');
      } else if (previousMinorsCount === 1) {
        setLevel('2nd Minor');
      } else if (previousMinorsCount === 2) {
        setLevel('3rd Minor (Guidance)');
      } else {
        setLevel('Suspension Pending');
      }
    } else {
      setMatchedStudentName('');
      setLevel('1st Minor'); 
    }
  }, [studentId, students, violations]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetStudent = students.find(s => s.studentId === studentId.trim());
    
    if (!targetStudent) {
      alert("Invalid Student ID. Please ensure the student exists in the database record.");
      return;
    }

    onLog({
      id: Date.now(),
      studentId: targetStudent.studentId,
      name: targetStudent.name,
      type,
      date: new Date().toISOString().split('T')[0],
      level
    });

    navigate('/violations');
  };

  return (
    <div className="p-6 max-w-xl mx-auto mt-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        
        <h2 className="text-xl font-bold text-[#00338D] mb-6">
          Log Student Violation Form
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Student ID
            </label>
            <input 
              type="text" 
              placeholder="e.g., 02000352033"
              className="w-full border border-slate-300 rounded-xl p-3 focus:border-[#00338D] focus:ring-2 focus:ring-[#00338D]/10 bg-slate-50/50 outline-none text-sm transition"
              value={studentId}
              onChange={e => setStudentId(e.target.value)}
              required
            />
            
            {matchedStudentName && (
              <p className="mt-2 text-xs font-semibold text-emerald-600 flex items-center gap-1">
                ✓ Student Located: <span className="font-bold uppercase text-slate-700">{matchedStudentName}</span>
              </p>
            )}
          </div>

          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Violation Reason Group
            </label>
            <select 
              className="w-full border border-slate-300 rounded-xl p-3 bg-white border-r-8 border-transparent focus:border-[#00338D] focus:ring-2 focus:ring-[#00338D]/10 outline-none text-sm transition cursor-pointer font-medium text-slate-700"
              value={type}
              onChange={e => setType(e.target.value)}
            >
              {reasons.map((r, index) => <option key={index} value={r}>{r}</option>)}
            </select>
          </div>

          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Severity / Offense Level (Auto-Calculated)
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full border border-slate-200 bg-slate-100 rounded-xl p-3 text-sm font-bold text-slate-700 outline-none cursor-not-allowed"
                value={level}
                readOnly
              />
              <span className="absolute right-3 top-3 text-[10px] uppercase font-extrabold tracking-widest text-slate-400 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-2xs">
                System Locked
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400 leading-relaxed">
              * The system scans this student's history to safeguard enforcement progression rules.
            </p>
          </div>

         
          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-[#00338D] hover:bg-[#002266] text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-xs transition cursor-pointer"
            >
              Save Record Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}