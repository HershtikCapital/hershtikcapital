/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PageId } from '../types';
import { Mail, Phone, Linkedin, ArrowRight, Shield } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0F19] text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Editorial Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3.5">
              <img 
                src="/src/assets/images/hershtik_logo_full_frame_1780410240664.png" 
                alt="Hershtik Capital corporate circular seal" 
                className="w-11 h-11 object-cover rounded-full shadow-lg shadow-amber-500/10 border border-amber-500/20"
                referrerPolicy="no-referrer"
              />
              <span className="font-sans font-bold tracking-wider text-xl text-white">
                HERSHTIK <span className="text-amber-500 font-normal">CAPITAL</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              Hershtik Capital is a private real estate investment firm acquiring premier single-family residential assets in Texas & Tennessee. We prioritize high-speed underwriting, operational certainty, and uncompromised transactional transparency.
            </p>
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://linkedin.com/company/hershtikcapital" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-sm border border-slate-800 bg-slate-900/50 flex items-center justify-center hover:border-amber-500 hover:text-amber-400 transition-all text-slate-400"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="mailto:kobi@hershtikcapital.com" 
                className="w-10 h-10 rounded-sm border border-slate-800 bg-slate-900/50 flex items-center justify-center hover:border-amber-500 hover:text-amber-400 transition-all text-slate-400"
                aria-label="Email Us"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="font-serif font-medium text-white uppercase tracking-wider text-xs mb-4 border-l-2 border-amber-500 pl-3">
              Institutional Index
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="text-slate-400 hover:text-amber-400 font-sans transition-colors text-left flex items-center"
                >
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-slate-600 group-hover:text-amber-400" />
                  Buyer's Profile
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('strategy')} 
                  className="text-slate-400 hover:text-amber-400 font-sans transition-colors text-left flex items-center"
                >
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-slate-600" />
                  Markets & Thesis
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about')} 
                  className="text-slate-400 hover:text-amber-400 font-sans transition-colors text-left flex items-center"
                >
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-slate-600" />
                  Financial Capacity
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('contact')} 
                  className="text-slate-400 hover:text-amber-400 font-sans transition-colors text-left flex items-center"
                >
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-slate-600" />
                  Submit Property
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="space-y-4">
            <h3 className="font-serif font-medium text-white uppercase tracking-wider text-xs border-l-2 border-amber-500 pl-3">
              Acquisition Desks
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-amber-500 mt-1 shrink-0" />
                <div>
                  <p className="text-slate-500 text-xs font-mono">PRIMARY INTAKE</p>
                  <a href="mailto:kobi@hershtikcapital.com" className="hover:text-amber-400 text-sm font-sans font-medium transition-colors">
                    kobi@hershtikcapital.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-amber-500 mt-1 shrink-0" />
                <div>
                  <p className="text-slate-500 text-xs font-mono">DALLAS & NASHVILLE DESK</p>
                  <span className="text-sm font-sans text-slate-300">
                    +1 (800) 555-HERK
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Shield className="w-4 h-4 text-amber-500 mt-1 shrink-0" />
                <div>
                  <p className="text-slate-500 text-xs font-mono">COMMISSIONS & FEES</p>
                  <span className="text-xs font-sans text-slate-400">
                    Always Protected & Paid Fast
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box - Required Rule */}
        <div className="border-t border-slate-800/80 pt-8 mt-8 text-xs text-slate-500 space-y-4">
          <p className="leading-relaxed">
            <strong className="text-slate-400">DISCLAIMER:</strong> Hershtik Capital LLC represents a proprietary real estate investment company and capital partnership network. Hershtik Capital is a cash buyer and does not act as a licensed real estate broker, financial adviser, or retail brokerage firm representation. Any investment indices, historic projections, migration metrics, and performance charts (encompassing period records from 2023 through 2026) are for informational, demonstration, and market-synthesis purposes only. Past performance of demographics and municipal acquisitions does not guarantee future investment returns.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-900 text-[11px] font-mono text-slate-600">
            <p>© {currentYear} Hershtik Capital LLC. All Rights Reserved. US Single-Family Focus.</p>
            <div className="flex space-x-4 mt-2 sm:mt-0">
              <span className="hover:text-amber-500 cursor-pointer">Security Protocols</span>
              <span>•</span>
              <span className="hover:text-amber-500 cursor-pointer">Partnership Terms</span>
              <span>•</span>
              <span className="hover:text-amber-500 cursor-pointer text-amber-500">Accredited Member</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
