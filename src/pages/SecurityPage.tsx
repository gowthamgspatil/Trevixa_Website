import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { Lock, Shield, CheckCircle, Eye, Code, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function SecurityPage() {
  const securityFeatures = [
    {
      icon: Lock,
      title: 'Encryption',
      description: 'AES-256 encryption for data at rest, TLS 1.3 for data in transit',
    },
    {
      icon: Shield,
      title: 'Authentication',
      description: '2FA support, SSO for Enterprise, secure password hashing with bcrypt',
    },
    {
      icon: CheckCircle,
      title: 'Compliance',
      description: 'SOC 2 Type II, GDPR, CCPA, HIPAA ready, regular security audits',
    },
    {
      icon: Eye,
      title: 'Access Control',
      description: 'Role-based access control, IP whitelisting, session management',
    },
    {
      icon: Code,
      title: 'Code Security',
      description: 'Regular penetration testing, vulnerability scanning, secure coding practices',
    },
    {
      icon: Users,
      title: 'Team Security',
      description: 'Audit logs, activity monitoring, threat detection, incident response',
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-white dark:bg-slate-900">
        {/* Header */}
        <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Security & Privacy First
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              We take security seriously. Your data is protected with enterprise-grade encryption and compliance standards.
            </p>
          </div>
        </section>

        {/* Security Features */}
        <section className="py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
              Security Features
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {securityFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={index}
                    className="p-8 border-0 shadow-lg hover:shadow-xl transition-shadow bg-white dark:bg-slate-800"
                  >
                    <Icon className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Compliance Badges */}
        <section className="py-20 px-4 md:px-8 bg-slate-50 dark:bg-slate-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
              Certifications & Compliance
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'SOC 2 Type II', description: 'Security, availability, and confidentiality' },
                { name: 'GDPR Compliant', description: 'EU data protection regulations' },
                { name: 'CCPA Compliant', description: 'California privacy rights' },
                { name: 'HIPAA Ready', description: 'Healthcare data protection' },
              ].map((cert, index) => (
                <Card
                  key={index}
                  className="p-8 border-2 border-blue-600 dark:border-blue-400 bg-white dark:bg-slate-900 text-center"
                >
                  <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {cert.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Security Info */}
        <section className="py-20 px-4 md:px-8">
          <div className="max-w-3xl mx-auto space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Data Encryption
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                All data transmitted to and from Trevixa is encrypted using TLS 1.3 protocol. Data stored in our systems is encrypted using AES-256, the same encryption standard used by the U.S. government for classified information.
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>In-transit encryption: TLS 1.3</li>
                <li>At-rest encryption: AES-256</li>
                <li>Key management: AWS KMS</li>
                <li>Regular key rotation</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Authentication & Access Control
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                We implement multiple layers of authentication and authorization to ensure only authorized users can access your data.
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Secure password hashing with bcrypt (12+ rounds)</li>
                <li>Two-factor authentication (2FA) support</li>
                <li>Single Sign-On (SSO) for Enterprise customers</li>
                <li>Role-based access control (RBAC)</li>
                <li>IP whitelisting for additional security</li>
                <li>Session timeout policies</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Infrastructure Security
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Our infrastructure is built on AWS with multiple layers of security controls.
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Hosted on AWS in secure data centers</li>
                <li>VPC isolation and security groups</li>
                <li>DDoS protection and rate limiting</li>
                <li>Web Application Firewall (WAF)</li>
                <li>Regular backups with encryption</li>
                <li>Disaster recovery procedures</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Monitoring & Incident Response
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                We continuously monitor our systems for threats and maintain an incident response program.
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>24/7 security monitoring</li>
                <li>Intrusion detection systems</li>
                <li>Automated threat analysis</li>
                <li>Incident response team on standby</li>
                <li>Security event logging and audit trails</li>
                <li>Regular penetration testing</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Data Privacy
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Your data is your own. We follow strict privacy principles and comply with global regulations.
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>No data sharing with third parties without consent</li>
                <li>GDPR right to data deletion</li>
                <li>CCPA privacy controls</li>
                <li>Data residency options available</li>
                <li>Regular privacy impact assessments</li>
                <li>Privacy by design principles</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Reporting a Vulnerability
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                If you discover a security vulnerability, please email us at security@trevixa.com instead of publicly disclosing it. We commit to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Acknowledging receipt within 24 hours</li>
                <li>Investigating within 3 business days</li>
                <li>Providing updates on our progress</li>
                <li>Crediting you in our security advisory (if desired)</li>
                <li>Working with you on responsible disclosure</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 md:px-8 bg-blue-600 dark:bg-blue-900">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Questions about security?
            </h2>
            <p className="text-lg mb-8">
              Our security team is here to help. Contact us for security audits, compliance questions, or general inquiries.
            </p>
            <a
              href="mailto:security@trevixa.com"
              className="inline-block bg-white text-blue-600 dark:text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Contact Security Team
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
}
