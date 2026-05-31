import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@balagtas.sti.edu.ph');
  const [password, setPassword] = useState('........');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.toLowerCase().trim();

    let assignedRole = 'staff'; 
    if (cleanEmail.startsWith('admin') || cleanEmail === 'osa@balagtas.sti.edu.ph') {
      assignedRole = 'admin';
    }

    console.log(`Logging in automatically with privilege tier: ${assignedRole.toUpperCase()}`);
    
    if (onLogin) {
      onLogin(assignedRole);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#F8FAFC] font-sans antialiased">
      <div className="flex flex-col items-center w-full max-w-[450px] px-6 py-10">
        
        
        <div className="text-center mb-6 w-full flex flex-col items-center justify-center">
          <img 
            src="/sti-logo-seal.png" 
            alt="STI Seal" 
            className="w-[100px] height-[100px] object-contain select-none mb-4" 
          />
          <h1 className="text-2xl font-black text-[#00338D] tracking-tight m-0">
            STI PASS
          </h1>
          <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
            Entry & Violation System
          </p>
        </div>

        
        <div className="bg-white w-full p-8 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 font-medium text-center leading-relaxed mb-6">
            Log in using your institutional credentials to access your specific portal workspace.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            
           
            <div className="w-full">
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                Email Address
              </label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address" 
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs bg-slate-50/50 outline-none focus:border-[#00338D] transition"
                required
              />
            </div>

           
            <div className="w-full">
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                Password
              </label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Password" 
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs bg-slate-50/50 outline-none focus:border-[#00338D] transition"
                required
              />
            </div>

            
            <div className="text-right">
              <a href="#forgot" className="text-[11px] font-bold text-[#00338D] hover:underline tracking-wide">
                Forgot Password?
              </a>
            </div>

           
            <button 
              type="submit" 
              className="w-full bg-[#00338D] hover:bg-[#002266] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-2xs cursor-pointer"
            >
              Log In
            </button>
          </form>

          
          <div className="text-center mt-6">
            <a href="#support" className="text-[11px] font-bold text-[#00338D] hover:underline tracking-wide">
              Need help? Contact support
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}