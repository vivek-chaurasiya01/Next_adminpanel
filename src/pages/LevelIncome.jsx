import { useState, useEffect } from 'react';
import { Layers, Calendar, User, TrendingUp, RefreshCw } from 'lucide-react';
import { toast } from 'react-hot-toast';
import API from '../services/api';

export default function LevelIncome() {
  const [incomeRecords, setIncomeRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIncome();
  }, []);

  const fetchIncome = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/referrals/income');
      if (data.success) {
        setIncomeRecords(data.data);
      }
    } catch (error) {
      console.error('Error fetching level income:', error);
      toast.error('Failed to load level income history');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Level Income</h1>
          <p className="text-slate-500 dark:text-slate-400">Track earnings generated from your referral network.</p>
        </div>
        <button 
          onClick={fetchIncome}
          disabled={loading}
          className="flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex justify-center items-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : incomeRecords.length === 0 ? (
        <div className="flex-1 flex flex-col justify-center items-center text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="w-16 h-16 bg-blue-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-blue-500">
            <Layers size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No Level Income Yet</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm">Earnings from your team's investments will appear here. Build your network to start earning!</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Date</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">From User</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Level</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {incomeRecords.map((record) => (
                  <tr key={record._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <Calendar size={14} />
                      {new Date(record.date).toLocaleDateString()} {new Date(record.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                          <User size={14} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900 dark:text-white">{record.generator?.fullName || 'Unknown'}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{record.generator?.email || ''}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2.5 py-1 rounded-md text-xs">
                        Level {record.referralLevel}
                      </span>
                    </td>
                    <td className="p-4 text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <TrendingUp size={14} /> +${record.incomeAmount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
