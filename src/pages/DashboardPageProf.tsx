import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import {
  TrendingUp,
  Calendar,
  Target,
  Brain,
  Zap,
  Award,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

// Sample data
const productivityData = [
  { week: 'Mon', tasks: 8, goals: 4, completed: 7 },
  { week: 'Tue', tasks: 12, goals: 5, completed: 10 },
  { week: 'Wed', tasks: 9, goals: 3, completed: 8 },
  { week: 'Thu', tasks: 14, goals: 6, completed: 12 },
  { week: 'Fri', tasks: 11, goals: 5, completed: 10 },
  { week: 'Sat', tasks: 6, goals: 2, completed: 6 },
  { week: 'Sun', tasks: 5, goals: 1, completed: 4 },
];

const performanceData = [
  { name: 'Goal Achievement', value: 85 },
  { name: 'Task Completion', value: 92 },
  { name: 'Schedule Adherence', value: 78 },
  { name: 'Learning Progress', value: 88 },
];

const timeData = [
  { name: 'Work', value: 45 },
  { name: 'Learning', value: 20 },
  { name: 'Health', value: 15 },
  { name: 'Personal', value: 20 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

const goalTrend = [
  { month: 'Jan', completed: 12, inProgress: 5 },
  { month: 'Feb', completed: 19, inProgress: 6 },
  { month: 'Mar', completed: 16, inProgress: 8 },
  { month: 'Apr', completed: 22, inProgress: 4 },
  { month: 'May', completed: 25, inProgress: 3 },
  { month: 'Jun', completed: 28, inProgress: 2 },
];

const DashboardPage = () => {
  const [timeRange, setTimeRange] = useState('week');

  const stats = [
    {
      label: 'Total Goals',
      value: '24',
      change: '+4',
      positive: true,
      icon: Target,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Tasks Completed',
      value: '147',
      change: '+12%',
      positive: true,
      icon: CheckCircle2,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      label: 'Current Streak',
      value: '23',
      change: 'days',
      positive: true,
      icon: Zap,
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      label: 'Avg Productivity',
      value: '87%',
      change: '+5%',
      positive: true,
      icon: TrendingUp,
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  const recentGoals = [
    { id: 1, title: 'Learn React Advanced Patterns', progress: 75, status: 'In Progress', daysLeft: 12 },
    { id: 2, title: 'Complete API Integration', progress: 100, status: 'Completed', daysLeft: 0 },
    { id: 3, title: 'Improve Time Management', progress: 60, status: 'In Progress', daysLeft: 20 },
    { id: 4, title: 'Reading Challenge - 12 Books', progress: 45, status: 'In Progress', daysLeft: 45 },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Welcome back, Alex! 👋
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Here's your productivity snapshot for this week
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-slate-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.gradient}`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <motion.div
                    animate={{ x: stat.positive ? [0, 3, 0] : [0, -3, 0] }}
                    transition={{ repeat: 3, repeatDelay: 2 }}
                    className={`text-sm font-semibold ${stat.positive ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {stat.change}
                  </motion.div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts Row 1 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-3 gap-6 mb-8"
          >
            {/* Productivity Chart */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Weekly Productivity</h3>
                <div className="flex gap-2">
                  {['week', 'month', 'year'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                        timeRange === range
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                      }`}
                    >
                      {range.charAt(0).toUpperCase() + range.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={productivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="week" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="tasks" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Time Distribution */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-slate-700"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Time Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={timeData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value">
                    {timeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {timeData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[idx] }}
                      ></div>
                      {item.name}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Charts Row 2 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-3 gap-6 mb-8"
          >
            {/* Goal Trend */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-slate-700"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Goal Progress Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={goalTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Area type="monotone" dataKey="completed" stackId="1" stroke="#3b82f6" fill="#3b82f6" opacity={0.6} />
                  <Area type="monotone" dataKey="inProgress" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" opacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Performance Scores */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-slate-700"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Performance</h3>
              <div className="space-y-4">
                {performanceData.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {item.name}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.value}%
                      </span>
                    </div>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: idx * 0.1, duration: 0.6 }}
                      className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden"
                      style={{ transformOrigin: 'left' }}
                    >
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Goals Section */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Active Goals</h3>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">
                Add Goal
              </Button>
            </div>

            <div className="space-y-4">
              {recentGoals.map((goal) => (
                <motion.div
                  key={goal.id}
                  whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
                  className="p-4 rounded-lg border border-gray-100 dark:border-slate-700 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 dark:text-white">{goal.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {goal.status === 'Completed' ? 'Completed' : `${goal.daysLeft} days remaining`}
                      </p>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className={`text-lg font-bold ${
                        goal.status === 'Completed'
                          ? 'text-green-600'
                          : 'text-blue-600 dark:text-blue-400'
                      }`}
                    >
                      {goal.progress}%
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden"
                    style={{ transformOrigin: 'left' }}
                  >
                    <div
                      className={`h-full rounded-full transition-all ${
                        goal.status === 'Completed'
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                          : 'bg-gradient-to-r from-blue-500 to-purple-500'
                      }`}
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
