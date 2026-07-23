import { Search, Moon, Sun, Bell, User, LogOut, UserCircle } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header({ toggleSidebar, toggleDarkMode, isDarkMode, adminDetails }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const goToProfile = () => {
    setIsProfileOpen(false);
    navigate('/profile');
  };
  return (
    <header className="bg-white dark:bg-slate-800 h-16 flex items-center justify-between px-6 border-b border-gray-100 dark:border-slate-700 sticky top-0 z-10 transition-colors duration-300">
      <div className="flex items-center gap-4">
        {/* Hamburger Menu Toggle */}
        <div 
          className="w-6 h-5 flex flex-col justify-between cursor-pointer group"
          onClick={toggleSidebar}
        >
          <span className="w-full h-0.5 bg-gray-400 group-hover:bg-gray-600 dark:bg-gray-400 dark:group-hover:bg-gray-200 transition-colors"></span>
          <span className="w-full h-0.5 bg-gray-400 group-hover:bg-gray-600 dark:bg-gray-400 dark:group-hover:bg-gray-200 transition-colors"></span>
          <span className="w-full h-0.5 bg-gray-400 group-hover:bg-gray-600 dark:bg-gray-400 dark:group-hover:bg-gray-200 transition-colors"></span>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white transition-colors">Dashboard</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search here..." 
            className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-600 rounded-full text-sm outline-none focus:border-blue-300 dark:focus:border-blue-500 w-64 text-gray-700 dark:text-gray-200 transition-colors"
          />
        </div>
        
        <button 
          onClick={toggleDarkMode}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button className="relative text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center border-2 border-white dark:border-slate-800">8</span>
        </button>

        <div className="relative">
          <div 
            className="flex items-center gap-3 cursor-pointer pl-4 border-l border-gray-100 dark:border-slate-700 select-none"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <div className="w-9 h-9 bg-gray-200 dark:bg-slate-600 rounded-full flex items-center justify-center overflow-hidden">
               <User size={20} className="text-gray-500 dark:text-gray-300" />
            </div>
            <div className="hidden md:block text-sm">
              <p className="font-semibold text-gray-700 dark:text-gray-200 leading-tight transition-colors">{adminDetails?.name || 'Admin'}</p>
              <p className="text-gray-400 text-xs transition-colors">{adminDetails?.role || 'Super Admin'}</p>
            </div>
          </div>

          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 py-2 overflow-hidden z-20">
              <button 
                onClick={goToProfile}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-700 flex items-center gap-3 transition-colors"
              >
                <UserCircle size={18} className="text-gray-400" />
                View Profile
              </button>
              <button 
                onClick={handleLogout}
                className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 flex items-center gap-3 transition-colors"
              >
                <LogOut size={18} className="text-red-400" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
