/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId } from '../types';
import { VALUE_PROPS, BUYING_CRITERIA } from '../data';
import { Zap, Briefcase, ShieldCheck, ArrowRight, Home, CheckCircle, ShieldAlert, Sparkles, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function HomeView({ setCurrentPage }: HomeViewProps) {
  // Map our dynamic data icons
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Lightning':
        return <Zap className="w-8 h-8 text-amber-500" />;
      case 'Briefcase':
        return <Briefcase className="w-8 h-8 text-amber-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-amber-500" />;
      default:
        return <Zap className="w-8 h-8 text-amber-500" />;
    }
  };

  return (
    <div className="space-y-36 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[680px] bg-slate-950 flex items-center pt-32 pb-24 overflow-hidden">
        {/* Ambient Overlay Layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent z-10" />
        
        {/* Background Image of Luxury Single-Family Home */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_single_family_1780403290058.png"
            alt="Hershtik Capital Premier Single-Family Asset"
            className="w-full h-full object-cover object-center scale-102 filter brightness-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-20 w-full">
          <div className="max-w-3xl space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full text-amber-400 text-xs font-mono tracking-widest uppercase"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Institutional Acquisitions</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-white leading-tight"
            >
              Reliable Cash Buyer for Texas & Tennessee <span className="text-amber-500 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-500">Single-Family</span> Residential.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-light"
            >
              We close property cash purchases in as few as 7 days, fully protecting your agent commissions and fees without bank delays.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-5 pt-6"
            >
              <button
                id="hero-submit-cta"
                onClick={() => setCurrentPage('contact')}
                className="px-8 py-4 bg-amber-500 text-slate-950 font-sans font-semibold rounded-sm text-xs uppercase tracking-wider hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/25 transition-all flex items-center justify-center space-x-2 group"
              >
                <span>Submit a Property</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              
              <button
                id="hero-strategy-cta"
                onClick={() => setCurrentPage('strategy')}
                className="px-8 py-4 bg-slate-900/90 border border-slate-800 text-white font-sans font-medium rounded-sm text-xs uppercase tracking-wider hover:bg-slate-800 transition-all"
              >
                View Target Markets
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust & Underwriting Velocity Stats Strip */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-slate-900 border border-slate-850 rounded-sm p-10 md:p-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          <div className="flex flex-col items-center text-center p-4">
            <span className="text-4xl sm:text-5xl font-mono font-bold text-amber-500">24h</span>
            <span className="text-slate-400 text-xs font-mono uppercase tracking-widest mt-3">Underwriting Review</span>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <span className="text-4xl sm:text-5xl font-mono font-bold text-slate-100">0%</span>
            <span className="text-slate-400 text-xs font-mono uppercase tracking-widest mt-3">Financing Delay</span>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <span className="text-4xl sm:text-5xl font-mono font-bold text-amber-500">As-Is</span>
            <span className="text-slate-400 text-xs font-mono uppercase tracking-widest mt-3">All Conditions Accepted</span>
          </div>
        </div>
      </section>

      {/* Value Prop for Agents/Wholesalers Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-semibold">PARTNERSHIP VALUE</h2>
          <p className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-white">
            Why Dealmakers Work With Hershtik Capital
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-4">
          {VALUE_PROPS.map((prop) => (
            <div 
              key={prop.id}
              className="bg-slate-900 p-10 border border-slate-850 rounded-sm hover:border-slate-700 hover:bg-slate-900/80 transition-all flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="p-3 bg-slate-850 rounded-sm w-fit">
                  {renderIcon(prop.icon)}
                </div>
                <h3 className="text-lg font-sans font-semibold text-white">{prop.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">{prop.description}</p>
              </div>
              <div className="border-t border-slate-800/80 mt-8 pt-5">
                <span className="text-xs font-mono text-amber-500 uppercase tracking-widest">{prop.shortLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Target Asset Criteria Section */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Text Criteria Column */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <h2 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-semibold">BUYING PROFILE</h2>
              <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white tracking-tight">
                Streamlined Property Parameters
              </h3>
              <p className="text-slate-400 text-sm font-light">
                To guarantee our rapid 24-hour underwriting, we acquire assets matching these specific criteria:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {BUYING_CRITERIA.map((criteria, i) => (
                <div key={i} className="flex space-x-4 items-start">
                  <CheckCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-white text-xs font-sans font-semibold uppercase tracking-wider">{criteria.category}</h4>
                    <p className="text-slate-450 text-xs leading-relaxed font-light">{criteria.details}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-amber-500/5 rounded-sm border border-amber-500/10 flex items-start space-x-4 max-w-xl">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-[10px] font-bold font-sans uppercase tracking-widest text-amber-400">EXCLUSIVELY RESIDENTIAL</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  We focus strictly on suburban single-family detached homes, townhomes, and value-add infill housing formats to avoid complex commercial zoning delays.
                </p>
              </div>
            </div>
          </div>

          {/* Visual Showcase */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1.5 bg-amber-500/10 rounded-sm blur-md" />
            <div className="relative overflow-hidden rounded-sm border border-slate-800 bg-slate-950">
              <img
                src="/src/assets/images/dallas_suburban_home_1780403309887.png"
                alt="Suburban asset"
                className="w-full h-[400px] object-cover filter brightness-90 group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-8 space-y-3">
                <div className="inline-flex items-center space-x-1.5 bg-slate-950/90 text-amber-400 text-[10px] font-mono py-1 px-3 rounded-sm uppercase tracking-widest border border-slate-800">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  <span>DALLAS-FORT WORTH</span>
                </div>
                <h4 className="text-white font-sans font-semibold text-sm">Example Single-Family Yield Focus</h4>
                <p className="text-slate-400 text-xs font-light leading-relaxed">
                  Underwritten, funded with private capital, and closed with zero contingencies in 8 calendar days.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Commission Guarantee Strip */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-850 p-12 rounded-sm flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
          <div className="space-y-4 relative z-10 max-w-2xl">
            <h3 className="text-amber-500 font-mono text-[10px] uppercase tracking-widest font-semibold flex items-center space-x-2">
              <span>● COMMISSIONS GUARANTEED</span>
            </h3>
            <h4 className="text-xl sm:text-2xl text-white font-sans font-bold tracking-tight">
              Honoring your wholesale spreads and listing commissions.
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              Submit on-market pocket listings or off-market contracts. We protect broker fees fully and act immediately.
            </p>
          </div>
          <button
            id="register-buyers-list-cta"
            onClick={() => setCurrentPage('contact')}
            className="px-8 py-4 bg-amber-500 text-slate-950 font-sans font-semibold text-xs uppercase tracking-wider rounded-sm hover:bg-amber-400 transition-all shrink-0 w-full md:w-auto text-center"
          >
            Submit Property
          </button>
        </div>
      </section>

    </div>
  );
}
