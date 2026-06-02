/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId, MarketMetric } from '../types';
import { MARKET_INSIGHTS, HISTORICAL_CHART_DATA } from '../data';
import { Cpu, Users, Zap, TrendingUp, Sparkles, Home, CheckCircle2, ShieldAlert, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface StrategyViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function StrategyView({ setCurrentPage }: StrategyViewProps) {
  const [selectedYear, setSelectedYear] = useState<string>('2026');

  const selectedData = HISTORICAL_CHART_DATA.find(d => d.year === selectedYear) || HISTORICAL_CHART_DATA[3];

  // Helper to render three Ds icons
  const getThreeDIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case 'demographics':
        return <Users className="w-5 h-5 text-amber-500" />;
      case 'digitization':
        return <Cpu className="w-5 h-5 text-amber-500" />;
      case 'decarbonization':
        return <Zap className="w-5 h-5 text-amber-500" />;
      default:
        return <Layers className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <div className="space-y-36 pb-32">
      {/* Intro Hero Thesis */}
      <section className="bg-slate-950 border-b border-slate-900/60 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-semibold">INVESTMENT THESIS</h2>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
              {MARKET_INSIGHTS.intro}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              {MARKET_INSIGHTS.thesis}
            </p>
          </div>

          {/* Three Ds Tech-Grid Display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 bg-slate-900 p-10 border border-slate-850 rounded-sm">
            {MARKET_INSIGHTS.threeDs.map((d, index) => (
              <div key={index} className="space-y-4">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-slate-800 rounded-sm">
                    {getThreeDIcon(d.title)}
                  </div>
                  <h3 className="text-white font-sans font-semibold text-base">{d.title}</h3>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demographics Growth Rate Chart */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-slate-900 rounded-sm border border-slate-850 p-10 md:p-12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-amber-500 text-xs font-mono uppercase tracking-widest font-semibold flex items-center space-x-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Migration Index</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-sans font-bold text-white tracking-tight">
                Net Annualized Migration Expansion Rates
              </h3>
              <p className="text-xs text-slate-400 font-light">
                Performance indicators comparing Dallas and Nashville to the national US average.
              </p>
            </div>

            {/* Interactive Timeline Tabs */}
            <div className="flex bg-slate-950 p-1 rounded border border-slate-850 self-start md:self-auto">
              {HISTORICAL_CHART_DATA.map((d) => (
                <button
                  key={d.year}
                  onClick={() => setSelectedYear(d.year)}
                  className={`px-5 py-22 text-xs font-mono font-semibold rounded-sm transition-all uppercase tracking-wider ${
                    selectedYear === d.year
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {d.year}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Representation Grid & Stats Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-slate-950 p-8 rounded-sm border border-slate-850">
            {/* SVG Vector Chart Area */}
            <div className="lg:col-span-8">
              <div className="relative w-full h-[280px] bg-[#0A0F1D] rounded p-6 border border-slate-900/60 flex flex-col justify-between">
                {/* Y-Axis Label overlays */}
                <div className="absolute left-3 top-3 text-[10px] text-slate-650 font-mono">6.0%</div>
                <div className="absolute left-3 top-[120px] text-[10px] text-slate-650 font-mono">4.0%</div>
                <div className="absolute left-3 top-[220px] text-[10px] text-slate-650 font-mono">2.0%</div>

                {/* SVG Visual Bars representing demographic migration */}
                <svg className="w-full h-full pt-8 pb-4" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Grid lines */}
                  <line x1="0" y1="10" x2="600" y2="10" stroke="#1E293B" strokeDasharray="4 4" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="#1E293B" strokeDasharray="4 4" />
                  <line x1="0" y1="180" x2="600" y2="180" stroke="#1E293B" strokeWidth="1.5" />

                  {/* Dallas Bar - Emerald or Gold accent */}
                  <rect
                    x="80"
                    y={180 - (selectedData.dallasGrowth * 28)}
                    width="60"
                    height={selectedData.dallasGrowth * 28}
                    fill="url(#dallasGrad)"
                    rx="1"
                    className="transition-all duration-500"
                  />
                  
                  {/* Nashville Bar - Solid Amber/Gold */}
                  <rect
                    x="240"
                    y={180 - (selectedData.nashvilleGrowth * 28)}
                    width="60"
                    height={selectedData.nashvilleGrowth * 28}
                    fill="url(#nashvilleGrad)"
                    rx="1"
                    className="transition-all duration-500"
                  />

                  {/* US National Average Bar - Slate */}
                  <rect
                    x="400"
                    y={180 - (selectedData.nationalAverage * 28)}
                    width="60"
                    height={selectedData.nationalAverage * 28}
                    fill="#475569"
                    rx="1"
                    className="transition-all duration-500"
                  />

                  {/* Labels on SVG */}
                  <text x="110" y="195" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">DALLAS (DFW)</text>
                  <text x="270" y="195" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">NASHVILLE</text>
                  <text x="430" y="195" fill="#64748B" fontSize="10" textAnchor="middle" fontFamily="monospace">US AVERAGE</text>

                  {/* Definitions for Gradients */}
                  <defs>
                    <linearGradient id="dallasGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#047857" />
                    </linearGradient>
                    <linearGradient id="nashvilleGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* KPI Numerical Metrics breakdown Column */}
            <div className="lg:col-span-4 space-y-6">
              <h4 className="text-white font-sans font-semibold text-sm border-b border-slate-800 pb-3">
                Year {selectedYear} Metrics
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">DFW Migration Growth:</span>
                  <span className="font-mono text-base font-bold text-emerald-400">+{selectedData.dallasGrowth}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Nashville Migration Growth:</span>
                  <span className="font-mono text-base font-bold text-amber-500">+{selectedData.nashvilleGrowth}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">US National Average:</span>
                  <span className="font-mono text-sm text-slate-400">+{selectedData.nationalAverage}%</span>
                </div>
              </div>
              <div className="bg-[#0A0F1D] p-5 border border-slate-900 rounded-sm text-xs text-slate-400 leading-relaxed font-light">
                Both Dallas and Nashville expand at nearly triple the speed of traditional domestic markets, ensuring steady single-family yield stability.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Market Detail Cards */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-24">
        <div className="text-center space-y-4">
          <h2 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-semibold">GEOGRAPHIC MARKETS</h2>
          <h3 className="text-2xl sm:text-3xl text-white font-sans font-bold tracking-tight">Active Core Locations</h3>
        </div>

        <div className="space-y-24">
          {MARKET_INSIGHTS.markets.map((m, index) => (
            <div 
              key={m.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image box (strict: single-family professional photography only) */}
              <div className={`lg:col-span-12 xl:col-span-5 ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-amber-500/10 rounded-sm blur-md" />
                  <div className="relative rounded-sm overflow-hidden border border-slate-800 bg-slate-950">
                    <img 
                      src={m.image} 
                      alt={m.name} 
                      className="w-full h-[320px] object-cover filter brightness-90 group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 flex space-x-3">
                      {m.stats.map((stat, idx) => (
                        <div key={idx} className="bg-slate-950/90 border border-slate-800 px-4 py-2 rounded-sm">
                          <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">{stat.label}</p>
                          <p className="text-xs text-white font-bold font-mono text-amber-400">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Strategy Desk Column */}
              <div className="lg:col-span-12 xl:col-span-7 space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-semibold">{m.subtitle}</h4>
                  <h3 className="text-2xl sm:text-3xl text-white font-sans font-bold tracking-tight mt-1">{m.name}</h3>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">{m.description}</p>

                {/* Tactical Edge Mitigation Box */}
                <div className="bg-slate-900 border-l-4 border-amber-500 p-6 rounded-r-sm space-y-2">
                  <div className="flex items-center space-x-2.5 text-amber-400">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <h4 className="text-xs uppercase tracking-wider font-bold font-mono">{m.mitigationTitle}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {m.mitigationDescription}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Message to Wholesalers/Agents Callout */}
      <section className="bg-slate-900 border-y border-slate-850 py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-8">
          <h3 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-bold">ADD US TO YOUR BUYERS LIST</h3>
          <h4 className="text-2xl sm:text-3xl text-white font-sans font-bold tracking-tight max-w-2xl mx-auto">
            We protect your commissions and wholesale spreads with quick performance.
          </h4>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed font-light">
            Skip contingent conventional mortgage processing. We evaluate assets in hours and close immediately using committed private capital.
          </p>
          <div className="pt-4">
            <button
              id="strategy-submit-cta"
              onClick={() => setCurrentPage('contact')}
              className="px-8 py-4 bg-amber-500 text-slate-950 font-sans font-semibold rounded-sm text-xs uppercase tracking-wider hover:bg-amber-400 transition-all shadow-md hover:shadow-amber-500/10"
            >
              Partner with Hershtik Capital
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
