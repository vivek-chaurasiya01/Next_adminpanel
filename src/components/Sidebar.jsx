import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckCircle, 
  RefreshCw, 
  Layers, 
  Wallet, 
  Users, 
  Share2, 
  ArrowRightLeft, 
  FileText, 
  CreditCard, 
  Settings, 
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  Box,
  UserCircle
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsSidebarOpen }) {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={18} /> },
    { name: 'Investments', path: '/investments', icon: <CheckCircle size={18} /> },
    { name: 'ROI Management', path: '/roi', icon: <RefreshCw size={18} /> },
    { name: 'Level Income', path: '/level-income', icon: <Layers size={18} /> },
    { name: 'Referral Tree', path: '/referral', icon: <Share2 size={18} /> },
    { name: 'Profile', path: '/profile', icon: <UserCircle size={18} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
  ];

  const handleLinkClick = () => {
    if (window.innerWidth < 768 && setIsSidebarOpen) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <aside 
      className={`h-screen bg-[#0f172a] text-gray-300 flex flex-col font-sans shrink-0 transition-all duration-300 overflow-hidden absolute md:relative z-30 ${
        isOpen ? 'w-64 translate-x-0' : '-translate-x-full md:translate-x-0 w-64 md:w-20'
      }`}
    >
      <div className={`p-6 pb-2 flex items-center ${isOpen ? 'gap-3 w-64' : 'justify-center w-64 md:w-20'}`}>
        <div className="w-8 h-8 flex items-center justify-center bg-white rounded-md shrink-0">
          <Box size={20} className="text-[#0f172a]" />
        </div>
        {(isOpen || window.innerWidth < 768) && (
          <div className={`whitespace-nowrap overflow-hidden transition-opacity duration-300 ${!isOpen && window.innerWidth >= 768 ? 'opacity-0 hidden' : 'opacity-100'}`}>
            <h1 className="text-white font-bold text-lg leading-tight tracking-tight">BlockChange</h1>
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Admin Panel</p>
          </div>
        )}
      </div>
      
      <div className={`flex-1 overflow-y-auto overflow-x-hidden p-4 scrollbar-hide ${isOpen ? 'w-64' : 'w-64 md:w-20'}`}>
        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={`flex items-center rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isOpen ? 'justify-between px-3 py-2.5' : 'px-3 py-2.5 md:justify-center md:p-3'
                } ${
                  isActive 
                    ? 'bg-[#1e3a8a] text-white' 
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
                title={!isOpen ? item.name : undefined}
              >
                <div className={`flex items-center ${isOpen ? 'gap-3' : 'gap-3 md:gap-0'}`}>
                  <span className="shrink-0">{item.icon}</span>
                  <span className={`${!isOpen ? 'md:hidden' : ''}`}>{item.name}</span>
                </div>
                {isOpen && !isActive && item.name !== 'Dashboard' && (
                  <ChevronRight size={14} className="text-gray-500 opacity-50 shrink-0" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className={`p-4 mt-auto ${isOpen ? 'w-64' : 'w-64 md:w-20 md:flex md:justify-center'}`}>
        {isOpen ? (
          <div className="bg-[#1e293b] rounded-xl p-4 flex gap-3 items-start border border-gray-700/50 shadow-lg whitespace-normal">
            <div className="mt-0.5 shrink-0">
               <ShieldCheck size={20} className="text-emerald-400" />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-1">Secure & Trusted</h4>
              <p className="text-xs text-gray-400 leading-snug">Your platform is running secure and protected.</p>
            </div>
          </div>
        ) : (
          <div className="w-12 h-12 bg-[#1e293b] rounded-xl flex items-center justify-center border border-gray-700/50 shadow-lg hidden md:flex" title="Secure & Trusted">
            <ShieldCheck size={24} className="text-emerald-400" />
          </div>
        )}
      </div>
    </aside>
  );
}
