import { motion } from "framer-motion";
import { Brain, Calendar, Target, BarChart3, Lightbulb, Workflow, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";

const features = [
  {
    icon: Target,
    title: "Task & Goal Management",
    description: "Set ambitious goals and let your AI twin break them into actionable tasks. Track progress automatically and receive intelligent suggestions to stay on course.",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Your Digital Twin analyzes your energy patterns, priorities, and commitments to create the perfect schedule. Never miss a deadline again.",
  },
  {
    icon: Brain,
    title: "Learning & Skill Tracking",
    description: "Track your learning journey across skills and subjects. Your twin suggests optimal learning paths and reminds you to practice consistently.",
  },
  {
    icon: Lightbulb,
    title: "Decision Assistance",
    description: "Faced with tough choices? Your Digital Twin analyzes options based on your values, past decisions, and goals to provide personalized recommendations.",
  },
  {
    icon: BarChart3,
    title: "Life Analytics Dashboard",
    description: "Visualize your productivity, habits, and growth with beautiful dashboards. Understand patterns and make data-driven improvements to your life.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate repetitive tasks and workflows. Your twin learns which actions you take regularly and offers to handle them automatically.",
  },
];

const roadmapItems = [
  {
    phase: "Phase 1",
    status: "current",
    title: "Foundation",
    items: ["Core Digital Twin AI", "Task Management", "Basic Scheduling", "Goal Tracking"],
  },
  {
    phase: "Phase 2",
    status: "upcoming",
    title: "Intelligence",
    items: ["Advanced Analytics", "Learning Algorithms", "Decision Engine", "Habit Formation"],
  },
  {
    phase: "Phase 3",
    status: "future",
    title: "Ecosystem",
    items: ["Third-party Integrations", "Team Collaboration", "API Access", "Mobile Apps"],
  },
  {
    phase: "Phase 4",
    status: "future",
    title: "Mastery",
    items: ["Predictive Insights", "Life Optimization AI", "Personal Coach", "Community Features"],
  },
];

export default function ProductPage() {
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
              The <span className="gradient-text">Digital Twin</span> Life Manager
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              A comprehensive AI platform that creates a virtual copy of you to manage, 
              optimize, and automate every aspect of your personal and professional life.
            </p>
            <Link to="/waitlist">
              <Button variant="hero" size="xl">
                Get Early Access
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful <span className="gradient-text">Features</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to transform your productivity and achieve your goals faster.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="feature-card group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Workflow Visual */}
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
              AI-Powered <span className="gradient-text">Workflow</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              See how your Digital Twin processes information and makes intelligent decisions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 md:p-12 gradient-border"
          >
            <div className="grid md:grid-cols-4 gap-6">
              {["Data Input", "Pattern Analysis", "Decision Making", "Action Execution"].map((step, index) => (
                <div key={step} className="relative">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary-foreground">{index + 1}</span>
                    </div>
                    <h4 className="font-semibold mb-2">{step}</h4>
                    <p className="text-sm text-muted-foreground">
                      {index === 0 && "Collect data from your connected apps and manual inputs."}
                      {index === 1 && "AI analyzes patterns in your behavior and preferences."}
                      {index === 2 && "Generate optimal recommendations and decisions."}
                      {index === 3 && "Automate tasks and provide actionable insights."}
                    </p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 -right-3 text-primary/40">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Product <span className="gradient-text">Roadmap</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Our vision for building the ultimate AI-powered life management platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roadmapItems.map((item, index) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`feature-card ${item.status === "current" ? "border-primary/50" : ""}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    item.status === "current" 
                      ? "bg-primary/20 text-primary" 
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {item.phase}
                  </span>
                  {item.status === "current" && (
                    <span className="text-xs text-primary">Active</span>
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.items.map((listItem) => (
                    <li key={listItem} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {listItem}
                    </li>
                  ))}
                </ul>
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
              Ready to Transform Your Productivity?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join the waitlist today and be among the first to experience the future of AI-powered life management.
            </p>
            <Link to="/waitlist">
              <Button variant="hero" size="xl">
                Join the Waitlist
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
