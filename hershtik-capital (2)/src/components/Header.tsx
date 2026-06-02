/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId } from '../types';
import { Home, ClipboardList, BookOpen, Layers, Menu, X, PlusCircle } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home' as PageId, label: 'Buyer Profile', icon: Home },
    { id: 'strategy' as PageId, label: 'Strategy & Markets', icon: BookOpen },
    { id: 'about' as PageId, label: 'Financial Strength', icon: Layers },
  ];

  const handleNav = (page: PageId) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Corporate Identity */}
          <div 
            onClick={() => handleNav('home')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <img 
              src="/src/assets/images/hershtik_logo_full_frame_1780410240664.png" 
              alt="Hershtik Capital corporate circular seal" 
              className="w-14 h-14 object-cover rounded-full shadow-lg shadow-amber-500/10 border border-amber-500/20"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-sans font-bold tracking-wider text-xl text-white group-hover:text-amber-400 transition-colors">
                  HERSHTIK
                </span>
                <span className="font-sans font-normal tracking-light text-xl text-amber-500">
                  CAPITAL
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-slate-400 font-mono">
                SINGLE-FAMILY ACQUISITIONS
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center space-x-2 text-sm font-medium tracking-wide transition-all duration-200 py-2 border-b-2 hover:border-amber-500/50 hover:text-amber-300 ${
                    isActive 
                      ? 'border-amber-500 text-amber-400' 
                      : 'border-transparent text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Direct Submit CTA */}
            <button
              id="header-submit-deal-cta"
              onClick={() => handleNav('contact')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-sm font-sans font-medium text-xs uppercase tracking-wider transition-all duration-300 scale-95 hover:scale-100 ${
                currentPage === 'contact'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                  : 'border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-slate-950 font-semibold shadow-md'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Submit a Deal</span>
            </button>
          </nav>

          {/* Mobile hamburger menu trigger */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-sm focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#0B1329] border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNav(item.id)}
                className={`flex items-center space-x-3 w-full px-4 py-3 text-left rounded-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-slate-800/60 text-amber-400 border-l-4 border-amber-500' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            id="mobile-nav-contact"
            onClick={() => handleNav('contact')}
            className={`flex items-center justify-center space-x-2 w-full mt-4 px-4 py-3 rounded-sm font-sans font-semibold text-xs uppercase tracking-wider text-center transition-colors ${
              currentPage === 'contact'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-slate-950'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Submit a Deal</span>
          </button>
        </div>
      )}
    </header>
  );
}
