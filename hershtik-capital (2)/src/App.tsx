/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import StrategyView from './components/StrategyView';
import AboutView from './components/AboutView';
import SubmitView from './components/SubmitView';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  const renderActiveView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView setCurrentPage={setCurrentPage} />;
      case 'strategy':
        return <StrategyView setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutView setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <SubmitView />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Real-time Institutional Earmark Notification Bar */}
      <div className="bg-[#0B132A] text-slate-350 text-[11px] font-mono border-b border-slate-900 py-2 px-4 shadow-sm relative z-50 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping shrink-0" />
            <span className="text-slate-400">ACTIVE ACQUISITIONS:</span>
            <span className="text-amber-400 font-semibold uppercase">TEXAS (DFW) & TENNESSEE (NASHVILLE)</span>
          </div>
          
          <div className="flex items-center space-x-3 text-slate-400">
            <span>Guaranteed Underwriting response: 24h</span>
            <span className="hidden md:inline text-slate-800">|</span>
            <button 
              id="sticky-top-contact-lnk"
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-amber-400 hover:text-amber-300 font-bold transition-all underline decoration-dotted capitalize"
            >
              Submit Property Assignment &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Main Corporate Sticky Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Multi-Screen Content Container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Institutional Legal Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
