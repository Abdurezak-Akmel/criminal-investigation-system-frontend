import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Scale, Lock, FileSearch, Users, ArrowRight } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Shield className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold text-white">Criminal Investigation System</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/10 border border-blue-500/20 rounded-full text-blue-400 text-sm mb-8">
              <Scale size={16} />
              <span>Law Enforcement Case Management Platform</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Modern Criminal{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Investigation
              </span>{' '}
              Management
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              A secure, streamlined platform for law enforcement agencies to manage cases, 
              track evidence with chain-of-custody, and collaborate on investigations efficiently.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2 text-lg"
              >
                Start Your Free Trial
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg font-medium transition-colors border border-white/10 text-lg"
              >
                Sign In to Dashboard
              </button>
            </div>
          </div>
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything You Need for Investigations
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive tools designed for modern law enforcement agencies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <FileSearch size={28} />,
                title: 'Case Management',
                description: 'Create, track, and manage investigation cases with detailed records, status updates, and role-based access control.',
              },
              {
                icon: <Lock size={28} />,
                title: 'Evidence Tracking',
                description: 'Securely upload and manage evidence files with encrypted storage, integrity verification, and audit trails.',
              },
              {
                icon: <Users size={28} />,
                title: 'Team Collaboration',
                description: 'Assign investigators, referees, and streamline communication across your department.',
              },
              {
                icon: <Scale size={28} />,
                title: 'Chain of Custody',
                description: 'Maintain complete audit logs showing every action taken on evidence, from submission to disposition.',
              },
              {
                icon: <Shield size={28} />,
                title: 'Role-Based Access',
                description: 'Granular permissions for submitters, referees, and administrators ensure data security.',
              },
              {
                icon: <FileSearch size={28} />,
                title: 'Reporting & Analytics',
                description: 'Generate comprehensive reports and download evidence files with full audit trail support.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { value: '100%', label: 'Secure & Encrypted' },
              { value: '24/7', label: 'Case Accessibility' },
              { value: 'Zero', label: 'Compromise on Data Integrity' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Modernize Your Investigations?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Join law enforcement agencies using our platform to streamline their case management workflow.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors inline-flex items-center gap-2"
          >
            Get Started Now
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Shield size={16} />
              <span>Criminal Investigation System &copy; {new Date().getFullYear()}</span>
            </div>
            <div className="flex items-center gap-6 text-gray-500">
              <a href="#" className="hover:text-gray-300 transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="hover:text-gray-300 transition-colors text-sm">Terms of Service</a>
              <a href="#" className="hover:text-gray-300 transition-colors text-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};