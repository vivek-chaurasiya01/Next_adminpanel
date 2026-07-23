import { useState, useEffect } from 'react';
import { RefreshCw, TrendingUp, Calendar, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import API from '../services/api';

export default function RoiHistory() {
  const [roiRecords, setRoiRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isTriggering, setIsTriggering] = useState(false);

  useEffect(() => {
    fetchRoiHistory();
  }, []);

  const fetchRoiHistory = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/roi');
      if (data.success) {
        setRoiRecords(data.data);
      }
    } catch (error) {
      console.error('Error fetching ROI history:', error);
      toast.error('Failed to load ROI history');
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerRoi = async () => {
    try {
      setIsTriggering(true);
      const { data } = await API.post('/roi/trigger');
      if (data.success) {
        toast.success(data.message || 'ROI processing completed successfully');
        fetchRoiHistory(); // Refresh the table
      }
    } catch (error) {
      console.error('Error triggering ROI:', error);
      toast.error(error.response?.data?.message || 'Failed to trigger ROI processing');
    } finally {
      setIsTriggering(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Credited': return <CheckCircle2 size={12} />;
      case 'Pending': return <Clock size={12} />;
      case 'Failed': return <AlertCircle size={12} />;
      default: return <CheckCircle2 size={12} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Credited': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'Pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'Failed': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">ROI History</h1>
          <p className="text-slate-500 dark:text-slate-400">Track your daily and weekly returns on your investments.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleTriggerRoi}
            disabled={isTriggering || loading}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50"
            title="Manually trigger the midnight ROI processing job"
          >
            {isTriggering ? (
               <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
               <Clock size={18} />
            )}
            Run System ROI
          </button>
          
          <button 
            onClick={fetchRoiHistory}
            disabled={loading}
            className="flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex-1 flex justify-center items-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : roiRecords.length === 0 ? (
        <div className="flex-1 flex flex-col justify-center items-center text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="w-16 h-16 bg-blue-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-blue-500">
            <TrendingUp size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No ROI History Found</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm">You haven't received any ROI yet. Returns will appear here once your investments start generating profit.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Date</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Plan Details</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Investment Amount</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">ROI Amount</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {roiRecords.map((record) => (
                  <tr key={record._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <Calendar size={14} />
                      {new Date(record.date).toLocaleDateString()} {new Date(record.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="p-4 text-sm font-medium text-slate-900 dark:text-white">
                      {record.investment?.planDetails || 'Unknown Plan'}
                    </td>
                    <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                      ${record.investment?.investmentAmount || 0}
                    </td>
                    <td className="p-4 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      +${record.roiAmount}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${getStatusColor(record.status)}`}>
                        {getStatusIcon(record.status)}
                        {record.status}
                      </span>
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
