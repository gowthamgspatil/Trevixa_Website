import React from 'react';
import { Layout } from '@/components/layout/Layout';

export function PrivacyPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-white dark:bg-slate-900 py-20 px-4 md:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Last updated: January 2026
          </p>

          <div className="prose dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                1. Introduction
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                Trevixa ("we", "us", "our", or "Company") operates the Trevixa website and service. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                2. Information We Collect
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Personal Information
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    • Name and email address<br />
                    • Account login credentials<br />
                    • Profile information<br />
                    • Payment information (processed securely via Stripe)<br />
                    • Communication preferences
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Usage Information
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    • IP address and browser type<br />
                    • Pages visited and time spent<br />
                    • Device information<br />
                    • Cookies and tracking pixels<br />
                    • Analytics data
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Content Information
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    • Projects and tasks you create<br />
                    • Files you upload<br />
                    • Communications within the platform<br />
                    • Team collaboration data
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Provide and maintain our services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Send marketing and promotional communications (with your consent)</li>
                <li>Monitor and analyze trends and usage</li>
                <li>Detect and prevent fraud and abuse</li>
                <li>Improve our website and services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                4. Data Retention
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We retain your personal information for as long as your account is active or as needed to provide services. You can request deletion of your data at any time, subject to legal obligations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                5. GDPR & Privacy Rights
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                If you are located in the EU, you have the following rights under GDPR:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Right to access your personal data</li>
                <li>Right to rectification of inaccurate data</li>
                <li>Right to erasure ("right to be forgotten")</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
                <li>Right to lodge a complaint with a supervisory authority</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                6. CCPA Privacy Rights
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                If you are a California resident, you have the following rights under CCPA:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Right to know what personal information is collected</li>
                <li>Right to know whether personal information is sold or disclosed</li>
                <li>Right to opt-out of the sale of personal information</li>
                <li>Right to delete personal information collected</li>
                <li>Right to non-discrimination for exercising CCPA rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                7. Security
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We use industry-standard security measures including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>HTTPS/TLS encryption for data in transit</li>
                <li>AES-256 encryption for data at rest</li>
                <li>Regular security audits and penetration testing</li>
                <li>SOC 2 Type II compliance</li>
                <li>Two-factor authentication</li>
                <li>IP whitelisting for Enterprise customers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                8. Cookies
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We use cookies to enhance your experience. You can control cookie settings in your browser. We use:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Essential cookies for authentication and security</li>
                <li>Preference cookies to remember your settings</li>
                <li>Analytics cookies to understand usage patterns</li>
                <li>Marketing cookies for targeted advertising</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                9. Third-Party Services
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                We use third-party services including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
                <li>Stripe for payment processing</li>
                <li>SendGrid for email delivery</li>
                <li>Google Analytics for usage analytics</li>
                <li>AWS for cloud infrastructure</li>
              </ul>
              <p className="text-gray-700 dark:text-gray-300 mt-4">
                These services have their own privacy policies and we encourage you to review them.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                10. Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                If you have questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-gray-700 dark:text-gray-300 mt-4">
                Email: privacy@trevixa.com<br />
                Address: Trevixa Inc., San Francisco, CA<br />
                Phone: +1 (555) 123-4567
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
