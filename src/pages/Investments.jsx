import { useState, useEffect } from 'react';
import { Plus, TrendingUp, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import API from '../services/api';

export default function Investments() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    investmentAmount: '',
    planDetails: 'Basic Plan',
    endDate: '',
    dailyRoiPercentage: '1.5'
  });

  useEffect(() => {
    fetchInvestments();
  }, []);

  const fetchInvestments = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/investments');
      if (data.success) {
        setInvestments(data.data);
      }
    } catch (error) {
      console.error('Error fetching investments:', error);
      toast.error('Failed to load investments');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateInvestment = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { data } = await API.post('/investments', formData);
      if (data.success) {
        toast.success('Investment created successfully!');
        setIsModalOpen(false);
        setFormData({
          investmentAmount: '',
          planDetails: 'Basic Plan',
          endDate: '',
          dailyRoiPercentage: '1.5'
        });
        fetchInvestments(); // Refresh list
      }
    } catch (error) {
      console.error('Error creating investment:', error);
      toast.error(error.response?.data?.message || 'Failed to create investment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Investments</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage and track all your active investment plans.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Plus size={18} /> New Investment
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex justify-center items-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : investments.length === 0 ? (
        <div className="flex-1 flex flex-col justify-center items-center text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="w-16 h-16 bg-blue-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-blue-500">
            <TrendingUp size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No Investments Yet</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-sm">You haven't made any investments yet. Start growing your portfolio by creating a new investment plan.</p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-5 py-2.5 rounded-lg font-medium transition-colors"
          >
            Create Your First Investment
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Plan Details</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Amount</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Daily ROI (%)</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Status</th>
                  <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">End Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {investments.map((inv) => (
                  <tr key={inv._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 text-sm font-medium text-slate-900 dark:text-white">{inv.planDetails}</td>
                    <td className="p-4 text-sm font-bold text-slate-900 dark:text-white">${inv.investmentAmount}</td>
                    <td className="p-4 text-sm text-emerald-600 dark:text-emerald-400 font-medium">+{inv.dailyRoiPercentage}%</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${
                        inv.status === 'Active' 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                      }`}>
                        {inv.status === 'Active' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <Calendar size={14} />
                      {new Date(inv.endDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Investment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md shadow-xl border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Create Investment</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Enter details for the new investment plan.</p>
            
            <form onSubmit={handleCreateInvestment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Amount ($)</label>
                <input 
                  type="number" 
                  min="1"
                  value={formData.investmentAmount}
                  onChange={(e) => setFormData({...formData, investmentAmount: e.target.value})}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  placeholder="e.g. 1000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Plan Name</label>
                <select 
                  value={formData.planDetails}
                  onChange={(e) => setFormData({...formData, planDetails: e.target.value})}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Starter Plan">Starter Plan (1% Daily)</option>
                  <option value="Basic Plan">Basic Plan (1.5% Daily)</option>
                  <option value="Pro Plan">Pro Plan (2% Daily)</option>
                  <option value="Premium Plan">Premium Plan (3% Daily)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Daily ROI (%)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={formData.dailyRoiPercentage}
                  onChange={(e) => setFormData({...formData, dailyRoiPercentage: e.target.value})}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">End Date</label>
                <input 
                  type="date" 
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[100px]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : 'Invest'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
