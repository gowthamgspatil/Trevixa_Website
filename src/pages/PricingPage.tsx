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

interface PricingTier {
  name: string;
  description: string;
  price: number;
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
    description: 'Perfect for small teams just getting started',
    price: 29,
    period: '/month',
    cta: 'Start free trial',
    features: [
      { name: 'Up to 5 team members', included: true },
      { name: 'Basic project templates', included: true },
      { name: 'Email support', included: true },
      { name: 'Community access', included: true },
      { name: 'Advanced analytics', included: false },
      { name: 'Custom integrations', included: false },
      { name: 'Priority support', included: false },
      { name: 'SSO & advanced security', included: false },
    ],
  },
  {
    name: 'Professional',
    description: 'For growing teams needing advanced features',
    price: 99,
    period: '/month',
    cta: 'Start free trial',
    highlighted: true,
    features: [
      { name: 'Up to 50 team members', included: true },
      { name: 'All Starter features', included: true },
      { name: 'Advanced analytics', included: true },
      { name: 'Custom integrations', included: true },
      { name: 'Priority email & chat support', included: true },
      { name: 'Custom workflows', included: true },
      { name: 'API access', included: true },
      { name: 'SSO & advanced security', included: false },
    ],
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with custom needs',
    price: 0,
    period: 'custom',
    cta: 'Contact sales',
    features: [
      { name: 'Unlimited team members', included: true },
      { name: 'All Professional features', included: true },
      { name: 'Dedicated account manager', included: true },
      { name: '24/7 phone & priority support', included: true },
      { name: 'SSO & advanced security', included: true },
      { name: 'Custom contracts & SLAs', included: true },
      { name: 'Data residency options', included: true },
      { name: 'Advanced compliance features', included: true },
      "Admin dashboard",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
      "On-premise option",
    ],
    cta: "Contact Sales",
    popular: false,
    comingSoon: true,
  },
];

const faqs = [
  {
    question: "When will Trevixa be available?",
    answer: "We're launching in Q2 2026. Join our waitlist to be among the first to access Trevixa when we go live.",
  },
  {
    question: "Is my data secure with Trevixa?",
    answer: "Absolutely. We use enterprise-grade encryption and never sell your data. Your Digital Twin is yours alone.",
  },
  {
    question: "Can I switch plans later?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 14-day money-back guarantee on all paid plans. If you're not satisfied, we'll refund your payment.",
  },
];

export default function PricingPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute inset-0 radial-gradient" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Simple, Transparent <span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Choose the plan that fits your needs. Start for free and upgrade as you grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative feature-card ${
                  plan.popular ? "border-primary/50" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-semibold px-4 py-1 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Most Popular
                    </span>
                  </div>
                )}
                
                {plan.comingSoon && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-muted text-muted-foreground text-xs font-semibold px-4 py-1 rounded-full">
                      Coming Soon
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to={plan.comingSoon ? "/contact" : "/waitlist"} className="block">
                  <Button
                    variant={plan.popular ? "hero" : "heroOutline"}
                    size="lg"
                    className="w-full"
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Got questions? We've got answers.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-xl p-6"
              >
                <h4 className="font-semibold mb-2">{faq.question}</h4>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 md:p-12 text-center gradient-border"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Our team is happy to help. Reach out and we'll get back to you as soon as possible.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
