import { Outlet } from 'react-router-dom';
import { Box, ShieldCheck } from 'lucide-react';
import { Toaster } from 'react-hot-toast';

export default function AuthLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white dark:bg-slate-900 transition-colors duration-300">
      <Toaster position="top-right" />
      
      {/* Left Side - Graphic/Branding */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#0f172a] text-white p-12 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -left-20 w-80 h-80 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-lg">
              <Box size={24} className="text-[#0f172a]" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">BlockChange</h1>
          </div>

          <div className="max-w-md">
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Manage your platform with <span className="text-blue-400">confidence.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Access powerful tools, real-time analytics, and comprehensive reporting all in one secure, modern dashboard.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-4 bg-white/10 backdrop-blur-sm p-5 rounded-2xl border border-white/10 max-w-sm">
          <ShieldCheck size={32} className="text-emerald-400 shrink-0" />
          <div>
            <h4 className="font-semibold text-white">Bank-Grade Security</h4>
            <p className="text-sm text-gray-400">Your data is encrypted and secure.</p>
          </div>
        </div>
      </div>

      {/* Right Side - Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 overflow-y-auto bg-slate-50 dark:bg-slate-900">
        <div className="w-full max-w-md bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl lg:shadow-none lg:bg-transparent lg:p-0">
          {/* Logo for mobile view */}
          <div className="flex lg:hidden items-center gap-3 mb-10 justify-center">
            <div className="w-10 h-10 flex items-center justify-center bg-[#0f172a] rounded-lg shadow-lg">
              <Box size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">BlockChange</h1>
          </div>
          
          <Outlet />
        </div>
      </div>
      
    </div>
  );
}
