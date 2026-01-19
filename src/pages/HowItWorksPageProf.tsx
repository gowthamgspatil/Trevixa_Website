import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain,
  Zap,
  Target,
  LineChart,
  Clock,
  Shield,
  Users,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Play,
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

const HowItWorksPageProf = () => {
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  const mainSteps = [
    {
      icon: Brain,
      title: 'Your Digital Twin is Created',
      description:
        'Start by creating your profile and answering questions about your goals, habits, preferences, and lifestyle.',
      details:
        'Our advanced AI analyzes all the information you provide to create a comprehensive digital profile that understands you better than anyone else.',
      color: 'text-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: Zap,
      title: 'AI Training & Learning',
      description:
        'Your Digital Twin learns from your daily activities, decisions, and patterns to improve continuously.',
      details:
        'Machine learning models analyze your behavior and adapt to provide increasingly personalized recommendations and assistance.',
      color: 'text-yellow-600',
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
    },
    {
      icon: Target,
      title: 'Personalized Recommendations',
      description:
        'Receive intelligent suggestions for goal setting, scheduling, task prioritization, and decision-making.',
      details:
        'Based on your unique patterns and values, your twin suggests the best path forward for each decision you need to make.',
      color: 'text-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
    },
    {
      icon: LineChart,
      title: 'Track & Optimize',
      description:
        'Monitor your progress with detailed analytics and watch your productivity multiply over time.',
      details:
        'Beautiful dashboards show you exactly where you stand and help you identify opportunities for improvement.',
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-900/20',
    },
  ];

  const features = [
    {
      icon: Target,
      title: 'Goal Management',
      description: 'Break down ambitious goals into milestones and track progress automatically.',
      steps: [
        'Set your annual, quarterly, and monthly goals',
        'AI breaks them into weekly tasks',
        'Get daily reminders and guidance',
        'Track progress with visual dashboards',
      ],
    },
    {
      icon: Clock,
      title: 'Smart Scheduling',
      description: 'Optimize your calendar based on energy levels and priorities.',
      steps: [
        'Your twin analyzes your energy patterns',
        'Optimal time blocks are suggested',
        'Meetings are scheduled intelligently',
        'Conflicts are automatically resolved',
      ],
    },
    {
      icon: Lightbulb,
      title: 'Decision Support',
      description: 'Get AI recommendations for important life choices.',
      steps: [
        'Describe your decision and options',
        'AI analyzes based on your values',
        'Previous decision patterns are reviewed',
        'Smart recommendations are provided',
      ],
    },
    {
      icon: LineChart,
      title: 'Life Analytics',
      description: 'Understand your patterns with advanced analytics.',
      steps: [
        'Data from all activities is collected',
        'Patterns and trends are identified',
        'Insights are visualized',
        'Recommendations are generated',
      ],
    },
  ];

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
            className="inline-block px-4 py-2 mb-6 bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-full"
          >
            <span className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
              🚀 How Trevixa Works
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Meet Your{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Digital Twin
            </span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            A step-by-step guide to understanding how Trevixa creates and powers your personal AI assistant.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all"
          >
            <Play className="w-5 h-5" />
            Watch Video Guide (2 min)
          </motion.button>
        </motion.div>
      </section>

      {/* Main Steps */}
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
              The Four Pillars of Trevixa
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              From creation to optimization—your journey to success
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {mainSteps.map((step, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                onClick={() => setExpandedStep(expandedStep === idx ? null : idx)}
                className="cursor-pointer"
              >
                <motion.div
                  layout
                  className={`rounded-xl border transition-all p-6 ${
                    expandedStep === idx
                      ? `${step.bg} border-current shadow-lg`
                      : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-current'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      className={`flex-shrink-0 p-4 rounded-lg bg-white dark:bg-slate-700 ${step.bg}`}
                    >
                      <step.icon className={`w-8 h-8 ${step.color}`} />
                    </motion.div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                            Step {idx + 1}: {step.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
                        </div>
                        <motion.div
                          animate={{ rotate: expandedStep === idx ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ArrowRight className="w-6 h-6 text-gray-400" />
                        </motion.div>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                          opacity: expandedStep === idx ? 1 : 0,
                          height: expandedStep === idx ? 'auto' : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mt-4 pt-4 border-t border-gray-200 dark:border-slate-600"
                      >
                        <p className="text-gray-600 dark:text-gray-400 mb-4">{step.details}</p>
                        <div className="bg-white/50 dark:bg-slate-700/50 rounded-lg p-4">
                          <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
                            What Happens:
                          </h4>
                          <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                              Advanced AI algorithms analyze your inputs
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                              Machine learning models are trained continuously
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                              Personalized insights are generated specifically for you
                            </li>
                          </ul>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Deep Dive */}
      <section className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Core Features Explained
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Understand how each powerful feature works
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white dark:bg-slate-700 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-slate-600"
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900">
                    <feature.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {feature.steps.map((step, stepIdx) => (
                    <motion.div
                      key={stepIdx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: stepIdx * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-900/20"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold mt-0.5">
                        {stepIdx + 1}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">{step}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Technology Section */}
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
              Built on Advanced Technology
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Powered by cutting-edge AI and machine learning
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Machine Learning',
                description: 'Continuously learns and adapts to your unique patterns and preferences.',
                icon: Brain,
              },
              {
                title: 'Real-time Analytics',
                description: 'Processes data instantly to provide immediate insights and recommendations.',
                icon: Zap,
              },
              {
                title: 'Data Security',
                description: 'Enterprise-grade encryption keeps all your personal data safe and secure.',
                icon: Shield,
              },
              {
                title: 'Natural Language',
                description: 'Understands and responds to your inputs in natural, conversational language.',
                icon: Users,
              },
              {
                title: 'Predictive Analytics',
                description: 'Anticipates challenges and opportunities before they happen.',
                icon: LineChart,
              },
              {
                title: 'Personalization',
                description: 'Every feature is customized to match your unique needs and goals.',
                icon: Lightbulb,
              },
            ].map((tech, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-blue-900/20 rounded-xl p-6 border border-gray-200 dark:border-slate-700"
              >
                <motion.div whileHover={{ scale: 1.2 }} className="mb-4">
                  <tech.icon className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                </motion.div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{tech.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{tech.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-600/10 to-blue-600/10 dark:from-indigo-900/20 dark:to-blue-900/20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Your Success Timeline
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              What to expect at each stage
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
              { time: 'Week 1', title: 'Setup & Learning', desc: 'Create your profile and help your twin understand you' },
              { time: 'Week 2-4', title: 'Initial Insights', desc: 'First personalized recommendations start arriving' },
              { time: 'Month 2', title: 'Optimization', desc: 'Your twin becomes increasingly accurate and helpful' },
              { time: 'Month 3+', title: 'Mastery', desc: 'Experience transformational productivity gains' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex gap-6 items-start group"
              >
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="flex-shrink-0 w-24 h-24 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white font-bold text-center flex-col"
                >
                  <span className="text-sm opacity-80">Day</span>
                  <span className="text-2xl">{idx + 1}</span>
                </motion.div>
                <div className="flex-grow pt-3">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{item.time}</h3>
                  <p className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 mb-2">{item.title}</p>
                  <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Meet Your Digital Twin?</h2>
          <p className="text-xl mb-8 opacity-95">
            Start your 14-day free trial and experience the power of AI-assisted productivity.
          </p>
          <Link to="/signup">
            <Button className="h-14 px-8 bg-white text-indigo-600 hover:bg-gray-100 rounded-lg font-semibold text-lg">
              Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
};

export default HowItWorksPageProf;
