/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId } from '../types';
import { ShieldCheck, Activity, Award, Check, DollarSign, ArrowRight, Layers, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function AboutView({ setCurrentPage }: AboutViewProps) {
  
  const corePillars = [
    {
      title: 'Data-Driven Sizing',
      subtitle: 'Precision Over Speculation',
      description: 'We do not engage in emotional bids. We model local asset yields, historical demand, and micro-markets (DFW and Nashville zip codes) with automated feeds to offer brokers realistic, firm numbers.',
      icon: Activity
    },
    {
      title: 'Frictional Decay Reduction',
      subtitle: 'Zero Bureaucracy, Pure Action',
      description: 'Traditional private equity firms run deals through multiple slow underwriting committees. At Hershtik Capital, our decision-makers review allocations directly, making acquisitions agile and smooth.',
      icon: ShieldCheck
    },
    {
      title: 'Uncompromising Integrity',
      subtitle: 'Protecting Our Partners',
      description: 'A transaction is only successful if interest is aligned. We protect wholesalers, defend listing agents’ double-ends, and handle troubled title situations with veteran expertise.',
      icon: Award
    }
  ];  return (
    <div className="space-y-36 pb-32">
      {/* Editorial Header Section */}
      <section className="bg-slate-950 pt-24 pb-20 border-b border-slate-900/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Mission Statement */}
            <div className="lg:col-span-7 space-y-8">
              <span className="text-amber-500 text-xs font-mono uppercase tracking-[0.25em] font-semibold flex items-center space-x-2">
                <span>● SYSTEMIC SERVICE</span>
              </span>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
                Our Structure is Built for Speed. We Transact Without Friction.
              </h1>
              
              <p className="text-slate-300 text-base leading-relaxed font-light">
                Hershtik Capital was established on a simple realization: residential real estate transactions are bogged down by bureaucracy. Institutional buyers are slowed by committee reviews, while retail buyers fail due to rigid mortgage guidelines. 
              </p>
              
              <p className="text-slate-450 text-sm leading-relaxed font-light">
                We operate differently. By leveraging direct lines of credit and hyper-localized expertise in Dallas and Nashville, we have engineered a system that underwrites and funds single-family residential properties instantly.
              </p>
            </div>

            {/* Quick Summary Sidebar/Visual Block */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-850 p-10 rounded-sm space-y-8">
              <h3 className="text-white font-sans font-bold text-base uppercase tracking-wider border-b border-slate-850 pb-4">
                Acquisitions Desk Standards
              </h3>
              
              <ul className="space-y-5 text-xs font-mono text-slate-300">
                <li className="flex items-center space-x-3.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>24-Hour Capital Performance Decisions</span>
                </li>
                <li className="flex items-center space-x-3.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Suburban Single-Family Target Focus</span>
                </li>
                <li className="flex items-center space-x-3.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>100% Cash Transfers / No Bank Appraisals</span>
                </li>
                <li className="flex items-center space-x-3.5">
                  <Check className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Direct Principal-to-Principal Underwriting</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-850 flex items-center justify-between text-[10px] text-slate-450 font-mono">
                <span>kobi@hershtikcapital.com</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Philosophy Details Pillars */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-bold">OPERATIONAL PILLARS</h2>
          <h3 className="text-2xl sm:text-3xl text-white font-sans font-bold tracking-tight">How We Outperform bloated corporate systems</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {corePillars.map((p, index) => {
            const IconComponent = p.icon;
            return (
              <div 
                key={index} 
                className="bg-slate-900/50 p-10 rounded-sm border border-slate-850 hover:border-slate-700 hover:bg-slate-900 transition-all space-y-5"
              >
                <div className="p-3 bg-slate-855 rounded-sm w-fit text-amber-500">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-500 text-xs font-mono uppercase tracking-widest">{p.subtitle}</h4>
                  <h3 className="text-lg font-sans font-semibold text-white mt-1.5">{p.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed font-light">{p.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Accredited Investors Sub-section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-slate-900 border border-slate-850 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
          
          {/* Subtle gold decoration bar on left */}
          <div className="absolute left-0 inset-y-0 w-1.5 bg-gradient-to-b from-amber-500 to-yellow-600" />
          
          <div className="lg:col-span-8 p-12 space-y-6 pl-14">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-sm text-amber-400 text-[10px] font-mono uppercase tracking-widest">
              <DollarSign className="w-3 h-3 text-amber-500" />
              <span>Accredited Equity Partnerships</span>
            </div>

            <h3 className="text-2xl sm:text-3xl text-white font-sans font-bold tracking-tight leading-tight">
              Backed by robust private capital structures. Built for permanent liquidity.
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed max-w-3xl font-light">
              While our primary mission is acquiring single-family assets direct from wholesalers and brokers, Hershtik Capital maintains persistent, robust capital alignments. 
            </p>

            <p className="text-slate-450 text-xs leading-relaxed max-w-3xl font-light">
              We aggregate and deploy discretionary capital lines and qualified private pools. This strong financial backing guarantees consistent liquidity and cash reserves available for immediate transfers.
            </p>

            {/* Subtle credential statement */}
            <div className="flex items-center space-x-2.5 text-slate-550 text-xs font-mono pt-5 border-t border-slate-850 max-w-xl">
              <Layers className="w-4 h-4 text-amber-500/60" />
              <span>Rule 506(c) Regulation D compliant partnerships.</span>
            </div>
          </div>

          {/* Side stats */}
          <div className="lg:col-span-4 bg-slate-950 p-12 border-t lg:border-t-0 lg:border-l border-slate-850/80 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-slate-450 text-xs font-mono uppercase tracking-widest">ESTABLISHED LIQUIDITY</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-light">
                We work directly with prominent title companies in Texas and Tennessee to issue proof of funds and close operations cleanly.
              </p>
            </div>

            <div className="space-y-6 pt-10">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-550 font-mono uppercase">FINANCING CONTINGENCY</span>
                <p className="text-lg font-bold font-mono text-emerald-400">0% RISK</p>
              </div>

              <button
                id="about-contact-cta"
                onClick={() => setCurrentPage('contact')}
                className="w-full py-3.5 bg-transparent border border-slate-800 text-slate-300 hover:text-white hover:border-amber-500 text-xs font-bold uppercase tracking-wider text-center transition-colors rounded-sm flex items-center justify-center space-x-2"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
