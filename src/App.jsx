import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import stiLogo from './assets/sti-logo.png';
import Login from './pages/Login';
import ViolationsList from './pages/ViolationsList';
import StudentLookup from './pages/StudentLookup';
import LogViolation from './pages/LogViolation';
import StudentsList from './pages/StudentsList';
import ViolationReasonsCrud from './pages/ViolationReasonsCrud';
import GuidancePending from './pages/GuidancePending';
import SuspensionsManager from './pages/SuspensionsManager';
import SemesterReset from './pages/SemesterReset';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  
  const [userRole, setUserRole] = useState(null); 

  
  const [students, setStudents] = useState([
    { studentId: "02000365485", name: "Joson, Shiela Mae P.", course: "BSIT", email: "joson.365485@balagtas.sti.edu.ph" },
    { studentId: "02000352033", name: "Luna, Paul John M.", course: "BSIT", email: "luna.352033@balagtas.sti.edu.ph" }, 
    { studentId: "02000352035", name: "Paguiligan, Jan Ezekiel A.", course: "BSIT", email: "paguiligan.123456@balagtas.sti.edu.ph" },
  ]);

 
  const [violations, setViolations] = useState([
    { id: 1, studentId: "02000365485", name: "Joson, Shiela Mae P.", type: "Uniform Policy", date: "2026-05-20", level: "1st Minor" },
    { id: 2, studentId: "02000352033", name: "Luna, Paul John M.", type: "Late Entry", date: "2026-05-22", level: "2nd Minor" }, 
    { id: 3, studentId: "02000352035", name: "Paguiligan, Jan Ezekiel A.", type: "Vandalism", date: "2026-05-24", level: "Suspension Pending" },
  ]);

  
  const [guidanceList, setGuidanceList] = useState([
    { id: 101, studentId: "02000352033", name: "Luna, Paul John M.", reason: "Accumulated Minors", status: "Pending" } 
  ]);

  const [reasons, setReasons] = useState([
    "Uniform Policy", "Late Entry", "Vandalism", "Cheating", "No ID Card"
  ]);

  const [suspensions, setSuspensions] = useState([
    { id: 201, studentId: "02000352035", name: "Paguiligan, Jan Ezekiel A.", reason: "Vandalism", duration: "3 Days", startDate: "2026-05-25" }
  ]);

 
  const addViolation = (newViolation) => {
    const updatedViolations = [newViolation, ...violations];
    setViolations(updatedViolations);

    const studentMinorHistory = updatedViolations.filter(
      v => v.studentId === newViolation.studentId && v.level.toLowerCase().includes('minor')
    ).length;

    if (studentMinorHistory === 3) {
      const alreadyEscalated = guidanceList.some(item => item.studentId === newViolation.studentId);
      
      if (!alreadyEscalated) {
        const guidanceEscalationRecord = {
          id: Date.now(),
          studentId: newViolation.studentId,
          name: newViolation.name,
          reason: "Accumulated 3 Minor Violations",
          status: "Pending"
        };
        
        setGuidanceList([guidanceEscalationRecord, ...guidanceList]);
        console.log(`🚨 System Flag Trigger: ${newViolation.name} automatically pushed to Guidance Referral Queue.`);
      }
    }
  };

  const addReason = (reason) => { if (!reasons.includes(reason)) setReasons([...reasons, reason]); };
  const deleteReason = (reasonToRemove) => setReasons(reasons.filter(r => r !== reasonToRemove));
  const markGuidanceDone = (id) => setGuidanceList(guidanceList.filter(item => item.id !== id));
  const addSuspension = (newSusp) => setSuspensions([newSusp, ...suspensions]);
  
  const resetSemesterData = () => {
    setViolations([]);
    setGuidanceList([]);
    setSuspensions([]);
    navigate('/violations');
  };

  const isLoginPage = location.pathname === "/";

  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
      isActive 
        ? 'bg-[#00338D] text-white shadow-sm' 
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
    }`;
  };

  const handleLoginSuccess = (detectedRole) => {
    setUserRole(detectedRole);
    navigate('/violations');
  };

  const handleLogout = () => {
    setUserRole(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans antialiased">
      {!isLoginPage && (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            
            
            <div className="flex items-center pl-2 space-x-3">
              <img 
                src={stiLogo} 
                alt="STI Balagtas Logo" 
                className="h-14 w-auto object-contain select-none max-h-[56px] transition-all" 
              />
              {userRole && (
                <span className={`text-[9px] uppercase font-extrabold tracking-widest px-2 py-0.5 rounded border ${
                  userRole === 'admin' ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}>
                  {userRole}
                </span>
              )}
            </div>

           
            <nav className="hidden lg:flex space-x-1 items-center">
              <Link to="/violations" className={getLinkClass('/violations')}>Log Table</Link>
              <Link to="/lookup" className={getLinkClass('/lookup')}>Lookup Profile</Link>
              <Link to="/log" className={getLinkClass('/log')}>File Infraction</Link>
              <Link to="/students" className={getLinkClass('/students')}>Student Directory</Link>
              
              {userRole === 'admin' && (
                <>
                  <Link to="/admin/reasons" className={getLinkClass('/admin/reasons')}>Config</Link>
                  <Link to="/admin/guidance" className={getLinkClass('/admin/guidance')}>Guidance Office</Link>
                  <Link to="/admin/suspensions" className={getLinkClass('/admin/suspensions')}>Suspensions</Link>
                </>
              )}
            </nav>

            
            <div className="flex items-center space-x-2">
              {userRole === 'admin' && (
                <Link to="/admin/reset" className="text-[10px] font-bold uppercase bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 px-3 py-1.5 rounded-lg transition tracking-wider">
                  Reset Term
                </Link>
              )}

              <button 
                onClick={handleLogout}
                className="text-[10px] font-bold uppercase bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg transition tracking-wider cursor-pointer"
              >
                Logout
              </button>
            </div>

          </div>
        </header>
      )}

      
      <main className="transition-all duration-150">
        <Routes>
          <Route path="/" element={<Login onLogin={handleLoginSuccess} />} />
          <Route path="/violations" element={<ViolationsList violations={violations} />} />
          <Route path="/lookup" element={<StudentLookup students={students} violations={violations} suspensions={suspensions} />} />         
          <Route path="/log" element={<LogViolation students={students} reasons={reasons} violations={violations} onLog={addViolation} />} />
          <Route path="/students" element={<StudentsList students={students} />} />
          
          
          <Route path="/admin/reasons" element={userRole === 'admin' ? <ViolationReasonsCrud reasons={reasons} onAdd={addReason} onDelete={deleteReason} /> : <Navigate to="/violations" replace />} />
          <Route path="/admin/guidance" element={userRole === 'admin' ? <GuidancePending list={guidanceList} onComplete={markGuidanceDone} /> : <Navigate to="/violations" replace />} />
          <Route path="/admin/suspensions" element={userRole === 'admin' ? <SuspensionsManager suspensions={suspensions} students={students} onAdd={addSuspension} /> : <Navigate to="/violations" replace />} />
          <Route path="/admin/reset" element={userRole === 'admin' ? <SemesterReset onReset={resetSemesterData} /> : <Navigate to="/violations" replace />} />
          
          
          <Route path="*" replace element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}