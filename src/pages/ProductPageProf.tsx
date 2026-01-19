import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain,
  Calendar,
  Target,
  BarChart3,
  Lightbulb,
  Workflow,
  ArrowRight,
  Check,
  Zap,
  Shield,
  Users,
  Rocket,
  TrendingUp,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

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

const features = [
  {
    icon: Brain,
    title: 'AI Digital Twin',
    description:
      'Intelligent assistant that learns your patterns, preferences, and goals to provide personalized recommendations.',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  {
    icon: Target,
    title: 'Goal Management',
    description:
      'Break down ambitious goals into achievable milestones with automatic progress tracking and smart reminders.',
    gradient: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-200 dark:border-purple-800',
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description:
      'AI-powered scheduling that respects your energy levels, priorities, and commitments for maximum productivity.',
    gradient: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'border-green-200 dark:border-green-800',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description:
      'Visualize productivity metrics, habit tracking, and growth patterns with beautiful real-time dashboards.',
    gradient: 'from-orange-500/20 to-red-500/20',
    borderColor: 'border-orange-200 dark:border-orange-800',
  },
  {
    icon: Lightbulb,
    title: 'Decision Support',
    description:
      'Get AI-powered recommendations for important life decisions based on your values and past choices.',
    gradient: 'from-yellow-500/20 to-amber-500/20',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description:
      'Automate repetitive tasks and create custom workflows. Your twin learns and suggests optimizations.',
    gradient: 'from-indigo-500/20 to-purple-500/20',
    borderColor: 'border-indigo-200 dark:border-indigo-800',
  },
];

const capabilities = [
  { icon: Zap, text: 'Lightning-fast Performance' },
  { icon: Shield, text: 'Enterprise-grade Security' },
  { icon: Users, text: 'Team Collaboration' },
  { icon: Lock, text: 'End-to-end Encryption' },
  { icon: TrendingUp, text: 'Advanced Analytics' },
  { icon: Rocket, text: 'AI-powered Insights' },
];

const ProductPageProf = () => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-slate-50 dark:from-slate-900 to-transparent">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-block px-4 py-2 mb-6 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-full"
          >
            <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              ✨ Next Generation Productivity
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Your{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Digital Twin
            </span>{' '}
            Awaits
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Meet Trevixa – an AI-powered platform that creates a digital version of you. It learns your patterns,
            understands your goals, and helps you achieve more in less time.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/signup">
              <Button className="h-14 px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-lg hover:shadow-xl transition-all">
                Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <button className="h-14 px-8 border-2 border-gray-300 dark:border-gray-600 text-slate-900 dark:text-white rounded-lg font-semibold text-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
              Watch Demo
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Powerful Features, Designed for You
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Everything you need to achieve your goals and unlock your full potential
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                onMouseEnter={() => setHoveredFeature(idx)}
                onMouseLeave={() => setHoveredFeature(null)}
                className={`p-8 rounded-xl border transition-all duration-300 ${
                  hoveredFeature === idx
                    ? 'border-blue-400 dark:border-blue-600 shadow-xl'
                    : 'border-gray-200 dark:border-slate-700'
                } ${feature.borderColor} bg-gradient-to-br ${feature.gradient} backdrop-blur-sm`}
              >
                <motion.div
                  animate={hoveredFeature === idx ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <feature.icon className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
                </motion.div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-900/20 dark:to-purple-900/20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Enterprise Capabilities
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Built with the highest standards of performance and security
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {capabilities.map((capability, idx) => (
              <motion.div key={idx} variants={itemVariants} className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center"
                  >
                    <capability.icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
                <p className="font-semibold text-slate-900 dark:text-white">{capability.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              How Trevixa Works
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Simple setup. Intelligent automation. Remarkable results.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                step: '01',
                title: 'Create Your Profile',
                description: 'Tell us about your goals, habits, and preferences. Your Digital Twin learns from this information.',
              },
              {
                step: '02',
                title: 'AI Training Begins',
                description: 'Our AI models analyze your patterns and behaviors to create an accurate digital representation.',
              },
              {
                step: '03',
                title: 'Get Recommendations',
                description: 'Receive personalized suggestions for scheduling, goal management, and decision-making.',
              },
              {
                step: '04',
                title: 'Watch Results Multiply',
                description: 'Track your progress with detailed analytics and watch yourself achieve more.',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex gap-6 items-start group cursor-pointer"
              >
                <div className="flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl group-hover:shadow-lg transition-shadow"
                  >
                    {item.step}
                  </motion.div>
                </div>
                <div className="flex-grow pt-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose Trevixa?
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                title: 'Traditional Methods',
                items: [
                  { text: 'Manual planning & scheduling', check: false },
                  { text: 'One-size-fits-all tools', check: false },
                  { text: 'Constant self-discipline required', check: false },
                  { text: 'Limited insights & analytics', check: false },
                  { text: 'No personalization', check: false },
                ],
              },
              {
                title: 'Trevixa',
                items: [
                  { text: 'AI-powered automation', check: true },
                  { text: 'Completely personalized', check: true },
                  { text: 'Intelligent assistance', check: true },
                  { text: 'Advanced analytics & insights', check: true },
                  { text: 'Learns & adapts', check: true },
                ],
              },
            ].map((column, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`p-8 rounded-xl border ${
                  idx === 1
                    ? 'bg-gradient-to-br from-blue-50 dark:from-blue-900/20 to-purple-50 dark:to-purple-900/20 border-blue-200 dark:border-blue-800'
                    : 'bg-gray-50 dark:bg-slate-700/50 border-gray-200 dark:border-slate-600'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-6 ${
                  idx === 1 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'
                }`}>
                  {column.title}
                </h3>
                <ul className="space-y-4">
                  {column.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                          item.check
                            ? 'bg-green-500'
                            : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        {item.check && <Check className="w-4 h-4 text-white" />}
                      </motion.div>
                      <span className={item.check ? 'text-slate-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'}>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Meet Your Digital Twin?</h2>
          <p className="text-xl mb-8 opacity-95">
            Start your 14-day free trial. No credit card required.
          </p>
          <Link to="/signup">
            <Button className="h-14 px-8 bg-white text-blue-600 hover:bg-gray-100 rounded-lg font-semibold text-lg">
              Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
};

export default ProductPageProf;
