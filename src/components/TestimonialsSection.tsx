import React from 'react';
import { Star, MessageCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface Testimonial {
  id: string;
  author: string;
  title: string;
  company: string;
  quote: string;
  image?: string;
  rating: number;
}

interface CaseStudy {
  id: string;
  company: string;
  logo: string;
  challenge: string;
  result: string;
  metric: string;
  slug: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    author: 'Sarah Chen',
    title: 'CEO',
    company: 'TechStartup Inc',
    quote:
      'Trevixa transformed how our team collaborates. We saw 40% productivity increase in just one month.',
    rating: 5,
  },
  {
    id: '2',
    author: 'Marcus Johnson',
    title: 'Product Manager',
    company: 'Digital Solutions',
    quote:
      'The interface is incredibly intuitive. Our team was productive from day one without training.',
    rating: 5,
  },
  {
    id: '3',
    author: 'Emily Rodriguez',
    title: 'Operations Director',
    company: 'Growth Labs',
    quote:
      'Customer support is exceptional. Every feature request was heard and many were implemented.',
    rating: 5,
  },
];

const caseStudies: CaseStudy[] = [
  {
    id: '1',
    company: 'TechStartup Inc',
    logo: '🚀',
    challenge: 'Team scattered across 3 time zones with no unified workflow',
    result: 'Centralized platform increased cross-team collaboration by 60%',
    metric: '+$500K in revenue captured through better project tracking',
    slug: 'techstartup-case-study',
  },
  {
    id: '2',
    company: 'Digital Solutions',
    logo: '💼',
    challenge: 'Manual processes causing 15% deadline miss rate',
    result: 'Automated workflows reduced deadline misses to <2%',
    metric: '30% faster project completion',
    slug: 'digital-solutions-case-study',
  },
  {
    id: '3',
    company: 'Growth Labs',
    logo: '📈',
    challenge: 'Difficulty tracking client ROI and project metrics',
    result: 'Real-time analytics dashboard gave instant visibility',
    metric: 'Upsold 40% more services to existing clients',
    slug: 'growth-labs-case-study',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Loved by teams worldwide
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Join thousands of companies trusting Trevixa for their workflows
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow bg-white dark:bg-slate-800"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {testimonial.author}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {testimonial.title} at {testimonial.company}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Case Studies Header */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Success Stories
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            See how leading companies use Trevixa to drive growth
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((caseStudy) => (
            <a
              key={caseStudy.id}
              href={`/case-study/${caseStudy.slug}`}
              className="group"
            >
              <Card className="h-full p-8 border-0 shadow-lg hover:shadow-xl transition-all hover:translate-y-[-4px] bg-white dark:bg-slate-800 cursor-pointer">
                {/* Logo */}
                <div className="text-5xl mb-4">{caseStudy.logo}</div>

                {/* Company Name */}
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {caseStudy.company}
                </h4>

                {/* Challenge */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Challenge
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {caseStudy.challenge}
                  </p>
                </div>

                {/* Result */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Result
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {caseStudy.result}
                  </p>
                </div>

                {/* Metric */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">
                    {caseStudy.metric}
                  </p>
                </div>

                {/* CTA Arrow */}
                <div className="mt-6">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm group-hover:translate-x-1 transition-transform inline-block">
                    Read case study →
                  </span>
                </div>
              </Card>
            </a>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              10K+
            </p>
            <p className="text-gray-600 dark:text-gray-400">Active Users</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              500+
            </p>
            <p className="text-gray-600 dark:text-gray-400">Companies</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              99.9%
            </p>
            <p className="text-gray-600 dark:text-gray-400">Uptime</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              4.8/5
            </p>
            <p className="text-gray-600 dark:text-gray-400">Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsShowcase() {
  return <TestimonialsSection />;
}
