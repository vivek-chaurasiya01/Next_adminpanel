import { useState, useEffect } from 'react';
import { Wallet, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import Highcharts from 'highcharts';
import HighchartsReactModule from 'highcharts-react-official';
const HighchartsReact = HighchartsReactModule.default || HighchartsReactModule;
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalInvestments: 0,
    totalRoiEarned: 0,
    totalLevelIncomeEarned: 0,
    walletBalance: 0,
    chartData: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      series: [
        { name: 'ROI Income', data: [0, 0, 0, 0, 0, 0, 0] },
        { name: 'Referral Income', data: [0, 0, 0, 0, 0, 0, 0] }
      ]
    }
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await API.get('/dashboard');
        if (response.data.success) {
          // Merge default chart structure if API doesn't return it to prevent crashes
          const apiData = response.data.data;
          if (!apiData.chartData) {
            apiData.chartData = {
              categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
              series: [
                { name: 'ROI Income', data: [0, 0, 0, 0, 0, 0, 0] },
                { name: 'Referral Income', data: [0, 0, 0, 0, 0, 0, 0] }
              ]
            };
          }
          setStats(apiData);
        }
      } catch (error) {
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('token');
          toast.error('Session expired. Please login again.');
          navigate('/login');
        } else {
          toast.error('Failed to load dashboard data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Highcharts configuration for dynamic growth trend (Area Spline)
  const chartOptions = {
    chart: {
      type: 'areaspline',
      backgroundColor: 'transparent',
      style: {
        fontFamily: 'inherit'
      }
    },
    title: {
      text: 'Earnings Growth Overview',
      align: 'left',
      style: {
        fontSize: '18px',
        fontWeight: '600',
        color: 'var(--highcharts-text-color, #1e293b)'
      }
    },
    xAxis: {
      categories: stats.chartData.categories,
      gridLineWidth: 0,
      lineColor: 'var(--highcharts-grid-color, #cbd5e1)',
      labels: { style: { color: 'var(--highcharts-text-color, #64748b)' } }
    },
    yAxis: {
      title: {
        text: 'Amount ($)',
        style: { color: 'var(--highcharts-text-color, #64748b)' }
      },
      gridLineColor: 'var(--highcharts-grid-color, #f1f5f9)',
      labels: { style: { color: 'var(--highcharts-text-color, #64748b)' } }
    },
    plotOptions: {
      areaspline: {
        fillOpacity: 0.1,
        marker: {
          enabled: false,
          symbol: 'circle',
          radius: 3,
          states: {
            hover: {
              enabled: true
            }
          }
        }
      }
    },
    series: [
      {
        name: stats.chartData.series[0]?.name || 'ROI Income',
        data: stats.chartData.series[0]?.data || [],
        color: '#3b82f6', // blue-500
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, 'rgba(59, 130, 246, 0.4)'],
            [1, 'rgba(59, 130, 246, 0)']
          ]
        }
      },
      {
        name: stats.chartData.series[1]?.name || 'Referral Income',
        data: stats.chartData.series[1]?.data || [],
        color: '#8b5cf6', // violet-500
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, 'rgba(139, 92, 246, 0.4)'],
            [1, 'rgba(139, 92, 246, 0)']
          ]
        }
      }
    ],
    credits: {
      enabled: false
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="flex flex-col items-center gap-4">
          <Activity className="animate-spin text-blue-600" size={40} />
          <p className="text-slate-500 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-0 py-4 md:p-6 [&_*]:[--highcharts-text-color:#1e293b] dark:[&_*]:[--highcharts-text-color:#cbd5e1] [&_*]:[--highcharts-grid-color:#e2e8f0] dark:[&_*]:[--highcharts-grid-color:#334155]">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome back! Here's what's happening with your account today.</p>
      </div>

      {/* 4 Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Total Investments */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total Investments</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">${stats.totalInvestments.toFixed(2)}</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-emerald-500 font-medium flex items-center gap-1">Active Plans</span>
          </div>
        </div>

        {/* Daily ROI */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total ROI Earned</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">${stats.totalRoiEarned.toFixed(2)}</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <DollarSign size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-slate-500 font-medium">Auto-credited daily</span>
          </div>
        </div>

        {/* Level Income */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Level Income</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">${stats.totalLevelIncomeEarned.toFixed(2)}</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <Users size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-slate-500 font-medium">From 5 downline levels</span>
          </div>
        </div>

        {/* Wallet Balance */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Wallet Balance</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">${stats.walletBalance.toFixed(2)}</h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Wallet size={20} />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-slate-500 font-medium">Available to withdraw</span>
          </div>
        </div>

      </div>

      {/* Highcharts Graph Section */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6">
        <HighchartsReact
          highcharts={Highcharts}
          options={chartOptions}
        />
      </div>
      
    </div>
  );
};

export default Dashboard;
