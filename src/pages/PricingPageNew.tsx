import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/ui/card';
import {
  Check,
  X,
  ArrowRight,
  Zap,
  Users,
  BarChart3,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

interface PricingTier {
  name: string;
  description: string;
  price: number | null;
  period: string;
  cta: string;
  highlighted?: boolean;
  features: {
    name: string;
    included: boolean;
  }[];
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    description: 'Perfect for individuals just getting started',
    price: 29,
    period: '/month',
    cta: 'Get Started',
    features: [
      { name: 'AI Task Management', included: true },
      { name: 'Basic Analytics', included: true },
      { name: 'Email Support', included: true },
      { name: 'Up to 100 tasks/month', included: true },
      { name: 'Team Collaboration', included: false },
      { name: 'Advanced Integrations', included: false },
    ],
  },
  {
    name: 'Professional',
    description: 'For growing teams and power users',
    price: 99,
    period: '/month',
    cta: 'Start Free Trial',
    highlighted: true,
    features: [
      { name: 'Everything in Starter', included: true },
      { name: 'Advanced Analytics', included: true },
      { name: 'Priority Support', included: true },
      { name: 'Team Collaboration', included: true },
      { name: 'Custom Integrations', included: true },
      { name: 'Unlimited tasks', included: true },
    ],
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large organizations',
    price: null,
    period: 'custom',
    cta: 'Contact Sales',
    features: [
      { name: 'Everything in Professional', included: true },
      { name: 'Dedicated Account Manager', included: true },
      { name: 'Custom Development', included: true },
      { name: 'SLA Guarantee', included: true },
      { name: 'Advanced Security', included: true },
      { name: 'On-premise Option', included: true },
    ],
  },
];

export function PricingPage() {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Choose the perfect plan for your needs. Always flexible to scale up or down.
            </p>

            {/* Billing Toggle */}
            <div className="flex justify-center items-center gap-4 mb-12">
              <span className="text-gray-600 dark:text-gray-400">Pay Monthly</span>
              <button className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-200 dark:bg-gray-700">
                <span className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform translate-x-1" />
              </button>
              <span className="text-gray-600 dark:text-gray-400">
                Pay Annually <span className="text-green-600 font-semibold">Save 20%</span>
              </span>
            </div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`p-8 relative flex flex-col h-full transition-all hover:shadow-xl ${
                  tier.highlighted 
                    ? 'border-2 border-blue-600 shadow-xl scale-105' 
                    : 'border border-gray-200 dark:border-gray-700'
                }`}>
                  {tier.highlighted && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">{tier.description}</p>

                  <div className="mb-6">
                    {tier.price ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold">${tier.price}</span>
                        <span className="text-gray-600 dark:text-gray-400">{tier.period}</span>
                      </div>
                    ) : (
                      <div className="text-3xl font-bold text-gray-600 dark:text-gray-400">
                        Custom Pricing
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={() => navigate('/signup')}
                    className={`w-full mb-8 ${
                      tier.highlighted
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
                    }`}
                  >
                    {tier.cta}
                  </Button>

                  <div className="space-y-4 flex-1">
                    {tier.features.map((feature) => (
                      <div key={feature.name} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 dark:text-gray-600 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={feature.included ? 'text-gray-900 dark:text-white' : 'text-gray-400'}>
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              {[
                {
                  q: 'Can I change my plan anytime?',
                  a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
                },
                {
                  q: 'Is there a free trial?',
                  a: 'Yes, all plans come with a 14-day free trial. No credit card required.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, PayPal, and bank transfers for enterprise plans.',
                },
                {
                  q: 'Do you offer refunds?',
                  a: 'Yes, we offer a 30-day money-back guarantee if you\'re not satisfied.',
                },
              ].map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                  className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-20 text-center bg-gradient-to-r from-blue-600 to-purple-600 p-12 rounded-lg text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-lg mb-8">Join thousands of users already using Trevixa to transform their productivity.</p>
            <motion.div
              className="flex justify-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <Button
                onClick={() => navigate('/signup')}
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Start Free Trial <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Link to="/contact">
                <Button variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
                  Schedule Demo
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

// Default export for backward compatibility
export default PricingPage;
