import { motion } from "framer-motion";
import { UserPlus, Brain, Wand2, ArrowRight, Smartphone, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

const steps = [
  {
    icon: UserPlus,
    number: "01",
    title: "User Onboarding & Data Input",
    description: "Start by connecting your existing tools and sharing your preferences. The more data you provide, the smarter your Digital Twin becomes.",
    details: [
      "Connect calendars, email, and productivity apps",
      "Set your goals, values, and priorities",
      "Define your typical routines and preferences",
      "Share historical data for faster learning",
    ],
  },
  {
    icon: Brain,
    number: "02",
    title: "AI Learning Your Behavior",
    description: "Your Digital Twin analyzes patterns in your work, decisions, and lifestyle. It continuously learns and adapts to understand you better.",
    details: [
      "Pattern recognition in your daily activities",
      "Understanding your decision-making style",
      "Learning your energy levels and peak hours",
      "Identifying habits and areas for improvement",
    ],
  },
  {
    icon: Wand2,
    number: "03",
    title: "Digital Twin Takes Action",
    description: "Once trained, your AI twin autonomously manages tasks, makes suggestions, and automates routine decisions on your behalf.",
    details: [
      "Automated task scheduling and reminders",
      "Proactive suggestions for goal achievement",
      "Smart prioritization of your to-do list",
      "Continuous optimization of your routines",
    ],
  },
];

const highlights = [
  {
    icon: Smartphone,
    title: "Works Everywhere",
    description: "Access your Digital Twin from any device. It syncs seamlessly across web, mobile, and desktop.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data is encrypted and secure. We never sell your information or train on your personal data.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "See improvements from day one. Your Digital Twin starts helping immediately while learning in the background.",
  },
];

export default function HowItWorksPage() {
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
              How <span className="gradient-text">Trevixa</span> Works
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              A simple three-step process to create your personal AI twin 
              and transform how you manage your life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 items-center`}
              >
                {/* Visual */}
                <div className="flex-1 w-full">
                  <div className="glass rounded-3xl p-8 md:p-12 gradient-border">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <step.icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <span className="text-5xl font-bold gradient-text opacity-50">{step.number}</span>
                    </div>
                    <div className="space-y-4">
                      {step.details.map((detail, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-muted-foreground">{detail}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{step.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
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
              Why It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Built with the latest AI technology and designed with your privacy in mind.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
                  <highlight.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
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
              Ready to Create Your Digital Twin?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join our waitlist and be among the first to experience the future of AI-powered life management.
            </p>
            <Link to="/waitlist">
              <Button variant="hero" size="xl">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
