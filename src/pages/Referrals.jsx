import { useState, useEffect } from 'react';
import { Share2, Users, Network, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import API from '../services/api';

export default function Referrals() {
  const [activeTab, setActiveTab] = useState('direct'); // 'direct' or 'tree'
  const [directReferrals, setDirectReferrals] = useState([]);
  const [referralTree, setReferralTree] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (activeTab === 'direct') {
      fetchDirectReferrals();
    } else {
      fetchReferralTree();
    }
  }, [activeTab]);

  const fetchDirectReferrals = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/referrals/direct');
      if (data.success) {
        setDirectReferrals(data.data);
      }
    } catch (error) {
      console.error('Error fetching direct referrals:', error);
      toast.error('Failed to load direct referrals');
    } finally {
      setLoading(false);
    }
  };

  const fetchReferralTree = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/referrals/tree');
      if (data.success) {
        setReferralTree(data.data);
      }
    } catch (error) {
      console.error('Error fetching referral tree:', error);
      toast.error('Failed to load referral tree');
    } finally {
      setLoading(false);
    }
  };

  const renderTreeNode = (node) => {
    return (
      <div key={node._id} className="ml-6 mt-4 relative">
        <div className="absolute -left-4 top-4 w-4 h-px bg-slate-300 dark:bg-slate-600"></div>
        <div className="absolute -left-4 top-0 bottom-0 w-px bg-slate-300 dark:bg-slate-600"></div>
        
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 shadow-sm inline-block min-w-[250px]">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{node.fullName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{node.email}</p>
            </div>
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded text-xs font-medium">
              Lvl {node.level}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
            <span className={`flex items-center gap-1 font-medium ${node.accountStatus === 'Active' ? 'text-emerald-500' : 'text-slate-500'}`}>
              {node.accountStatus === 'Active' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
              {node.accountStatus}
            </span>
            <span className="text-slate-400">
              {new Date(node.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        {node.downline && node.downline.length > 0 && (
          <div className="pl-2">
            {node.downline.map(child => renderTreeNode(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Referral Network</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage and view your direct referrals and complete network tree.</p>
      </div>

      <div className="bg-slate-100 dark:bg-slate-800/50 p-1 rounded-lg inline-flex mb-6">
        <button
          onClick={() => setActiveTab('direct')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-md font-medium text-sm transition-all ${
            activeTab === 'direct' 
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users size={16} /> Direct Referrals
        </button>
        <button
          onClick={() => setActiveTab('tree')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-md font-medium text-sm transition-all ${
            activeTab === 'tree' 
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Network size={16} /> Referral Tree
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex justify-center items-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : activeTab === 'direct' ? (
        /* Direct Referrals View */
        directReferrals.length === 0 ? (
          <div className="flex-1 flex flex-col justify-center items-center text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <div className="w-16 h-16 bg-blue-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-blue-500">
              <Share2 size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No Direct Referrals</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">Share your referral link to invite users and build your network.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-700">
                    <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Name</th>
                    <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Email</th>
                    <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Mobile</th>
                    <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Status</th>
                    <th className="p-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Joined Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {directReferrals.map((ref) => (
                    <tr key={ref._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 text-sm font-bold text-slate-900 dark:text-white">{ref.fullName}</td>
                      <td className="p-4 text-sm text-slate-600 dark:text-slate-400">{ref.email}</td>
                      <td className="p-4 text-sm text-slate-600 dark:text-slate-400">{ref.mobileNumber}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${
                          ref.accountStatus === 'Active' 
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                        }`}>
                          {ref.accountStatus === 'Active' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                          {ref.accountStatus || 'Pending'}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <Calendar size={14} />
                        {new Date(ref.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        /* Referral Tree View */
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 overflow-x-auto min-h-[400px]">
          {referralTree.length === 0 ? (
            <div className="flex h-full flex-col justify-center items-center text-center py-12">
              <div className="w-16 h-16 bg-blue-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-blue-500">
                <Network size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Network Empty</h3>
              <p className="text-slate-500 dark:text-slate-400">Your referral tree will appear here once users join under you.</p>
            </div>
          ) : (
            <div className="py-2 -ml-6">
              {referralTree.map(node => renderTreeNode(node))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
