import Link from 'next/link';
import { MessageSquare, Shield, Lock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-white/10 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold">WPSENDERX</span>
          </div>
          <div className="text-sm text-gray-400">
            Enterprise WhatsApp Solution
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-grow container mx-auto px-4 flex flex-col items-center justify-center text-center py-20">
        <div className="inline-block px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium mb-8 border border-blue-500/20">
          🚀 Launching Soon
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          The Future of Business Messaging
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mb-12">
          A powerful, multi-tenant WhatsApp Cloud API platform designed to scale your customer communication securely and efficiently.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl w-full text-left">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
              <MessageSquare className="h-6 w-6 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">Omnichannel Support</h3>
            <p className="text-gray-400 text-sm">Unified inbox for all your customer interactions.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-purple-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">Secure & Compliant</h3>
            <p className="text-gray-400 text-sm">Built with enterprise-grade security and Meta compliance.</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-green-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">Data Privacy</h3>
            <p className="text-gray-400 text-sm">Your data is yours. We prioritize user privacy.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-900 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} WPSENDERX. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
