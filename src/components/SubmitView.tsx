/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PropertySubmission } from '../types';
import { Mail, Phone, Calendar, Clock, Check, Linkedin, AlertCircle, Sparkles, Send, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SubmitView() {
  const [submissions, setSubmissions] = useState<PropertySubmission[]>([]);
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: 'TX',
    zipCode: '',
    propertyType: 'Single Family Detached',
    askingPrice: '',
    estimatedArv: '',
    estimatedRehab: '',
    submitterName: '',
    submitterEmail: '',
    submitterPhone: '',
    submitterRole: 'wholesaler',
    hasCommissionProtected: true,
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successDealId, setSuccessDealId] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  // Available mockup hours for scheduler
  const availableSlots = [
    '09:00 AM Central',
    '10:30 AM Central',
    '01:00 PM Central',
    '03:30 PM Central',
    '04:30 PM Central',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const randomId = 'HK-' + Math.floor(100000 + Math.random() * 900000);
    const newSubmission: PropertySubmission = {
      id: randomId,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      propertyType: formData.propertyType,
      askingPrice: Number(formData.askingPrice) || 0,
      estimatedArv: formData.estimatedArv ? Number(formData.estimatedArv) : undefined,
      estimatedRehab: formData.estimatedRehab ? Number(formData.estimatedRehab) : undefined,
      submitterName: formData.submitterName,
      submitterEmail: formData.submitterEmail,
      submitterPhone: formData.submitterPhone,
      submitterRole: formData.submitterRole as any,
      hasCommissionProtected: formData.hasCommissionProtected,
      notes: formData.notes,
      submittedAt: new Date().toLocaleDateString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setSubmissions([newSubmission, ...submissions]);
    setSuccessDealId(randomId);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      address: '',
      city: '',
      state: 'TX',
      zipCode: '',
      propertyType: 'Single Family Detached',
      askingPrice: '',
      estimatedArv: '',
      estimatedRehab: '',
      submitterName: '',
      submitterEmail: '',
      submitterPhone: '',
      submitterRole: 'wholesaler',
      hasCommissionProtected: true,
      notes: ''
    });
    setIsSubmitted(false);
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingDate && bookingTime) {
      setIsBooked(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 space-y-24">
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono font-bold">TRANSACT AS A PARTNER</h2>
        <h1 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
          Submit Properties & Initiate Quick Underwriting
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed font-light">
          Provide your asset metrics below. Our single-family acquisitions desk will review your details and submit a formal response within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Direct Action & Calendly Booking Simulator */}
        <div className="lg:col-span-5 space-y-12">
          
          {/* Institutional Contact Card */}
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-sm space-y-6">
            <h3 className="text-white text-base font-sans font-bold uppercase tracking-wider border-b border-slate-800 pb-3">
              Direct Acquisition Contacts
            </h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-slate-800 rounded text-amber-500 mt-1 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] font-mono">PRIORITY INBOX</p>
                  <a href="mailto:kobi@hershtikcapital.com" className="hover:text-amber-400 text-white font-sans text-sm font-semibold transition-colors block">
                    kobi@hershtikcapital.com
                  </a>
                  <p className="text-slate-400 text-xs mt-0.5">Send raw sheets or wholesale package packages directly to our founder.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-slate-800 rounded text-amber-500 mt-1 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] font-mono">ACQUISITION HOTLINE</p>
                  <span className="text-slate-200 font-sans text-sm font-semibold">
                    +1 (800) 555-HERK
                  </span>
                  <p className="text-slate-400 text-xs mt-0.5">Dallas & Nashville single-family buying desk representation.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-slate-800 rounded text-amber-500 mt-1 shrink-0">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] font-mono">CORPORATE SOCIALS</p>
                  <a 
                    href="https://linkedin.com/company/hershtikcapital" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-amber-400 text-white font-sans text-sm font-semibold transition-colors block"
                  >
                    linkedin.com/company/hershtikcapital
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Calendly Call Booking Component */}
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-sm space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full filter blur-xl pointer-events-none" />
            
            <div className="space-y-1.5">
              <span className="text-amber-500 text-[10px] font-mono uppercase tracking-widest font-semibold flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Instant Calendly Integration</span>
              </span>
              <h3 className="text-white text-base font-sans font-bold uppercase tracking-wider">
                Schedule a 10-Min Intro Call
              </h3>
              <p className="text-xs text-slate-400">
                Are you an active agent, wholesaler, or pocket builder? Book a fast, direct structural mapping session to synchronize formulas.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!isBooked ? (
                <form onSubmit={handleBooking} className="space-y-4 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Select Target Date</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3 py-2 text-white focus:outline-none focus:border-amber-500 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Available Call Time (EST/CST Alignment)</label>
                    <select
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3 py-2 text-white focus:outline-none focus:border-amber-500 font-mono"
                    >
                      <option value="">-- Choose Slot --</option>
                      {availableSlots.map((slot, i) => (
                        <option key={i} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    id="calendly-booking-submit"
                    type="submit"
                    className="w-full py-2.5 bg-slate-950 border border-amber-500/40 text-amber-400 rounded-sm text-xs uppercase tracking-wider font-semibold hover:bg-amber-500 hover:text-slate-950 transition-all flex items-center justify-center space-x-1.5"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Secure Booking on Kobi’s Calendar</span>
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 rounded-sm p-5 space-y-3"
                >
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <Check className="w-4 h-4" />
                    <span className="text-xs uppercase font-mono font-bold tracking-wider">Reserved successfully</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    A calendar invite containing Zoom link coordinates has been earmarked for <strong className="text-white">{bookingDate}</strong> at <strong className="text-white">{bookingTime}</strong>. We look forward to analyzing pipelines.
                  </p>
                  <button
                    onClick={() => setIsBooked(false)}
                    className="text-[10px] text-slate-400 hover:text-white underline font-mono cursor-pointer"
                  >
                    Reset and Book Another Call
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right Column: Dynamic submission Form */}
        <div className="lg:col-span-7 font-light">
          <div className="bg-slate-900 border border-slate-850 rounded-sm p-10 space-y-8">
            
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-white text-base font-sans font-bold uppercase tracking-wider">
                Deals Ingest Engine
              </h3>
              <p className="text-xs text-slate-400">
                Submit property details below to calculate current capital metrics.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  {/* Section A: Property Metrics */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500">
                      1. Property Profile & Financials
                    </h4>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Property Street Address</label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="e.g. 1408 Belmont Ave"
                        className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">City</label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="Dallas / Nashville"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Target State</label>
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="TX">Texas (DFW)</option>
                          <option value="TN">Tennessee (Nashville)</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Zip Code</label>
                        <input
                          type="text"
                          name="zipCode"
                          required
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          placeholder="e.g. 75201"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Property Category</label>
                        <select
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={handleInputChange}
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="Single Family Detached">Single Family Detached</option>
                          <option value="Townhome / Rowhouse">Townhome / Rowhouse</option>
                          <option value="Duplex / Triplex">Duplex or Triplex (Yield Focus)</option>
                          <option value="Value-Add Suburban Tract">Value-Add Infill Slot</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Asking Buy Price ($)</label>
                        <input
                          type="number"
                          name="askingPrice"
                          required
                          value={formData.askingPrice}
                          onChange={handleInputChange}
                          placeholder="e.g. 295000"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Estimated ARV (After Repair Value, Optional)</label>
                        <input
                          type="number"
                          name="estimatedArv"
                          value={formData.estimatedArv}
                          onChange={handleInputChange}
                          placeholder="e.g. 410000"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Est. Rehab Repair Cost (Optional)</label>
                        <input
                          type="number"
                          name="estimatedRehab"
                          value={formData.estimatedRehab}
                          onChange={handleInputChange}
                          placeholder="e.g. 45000"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section B: Submitter details */}
                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500">
                      2. Submitter Profile & Protections
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Your Role</label>
                        <select
                          name="submitterRole"
                          value={formData.submitterRole}
                          onChange={handleInputChange}
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="wholesaler">Wholesaler (Off-market assignment)</option>
                          <option value="agent">Real Estate Agent (On/Off market listing)</option>
                          <option value="broker">Licensed Managing Broker</option>
                          <option value="owner">Direct Property Owner</option>
                          <option value="other">Other Referral Partner</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Full Name</label>
                        <input
                          type="text"
                          name="submitterName"
                          required
                          value={formData.submitterName}
                          onChange={handleInputChange}
                          placeholder="e.g. Marcus Miller"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Contact Email</label>
                        <input
                          type="email"
                          name="submitterEmail"
                          required
                          value={formData.submitterEmail}
                          onChange={handleInputChange}
                          placeholder="marcus@agentnexus.com"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Mobile Phone</label>
                        <input
                          type="tel"
                          name="submitterPhone"
                          required
                          value={formData.submitterPhone}
                          onChange={handleInputChange}
                          placeholder="(555) 019-2834"
                          className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                    </div>

                    {/* Checkbox commission confirmation */}
                    <div className="bg-slate-950 p-4 border border-slate-800 rounded-sm flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="hasCommissionProtected"
                        name="hasCommissionProtected"
                        checked={formData.hasCommissionProtected}
                        onChange={handleInputChange}
                        className="mt-1 accent-amber-500 h-4 w-4 rounded-sm border-slate-800 bg-slate-900"
                      />
                      <label htmlFor="hasCommissionProtected" className="text-xs text-slate-350 leading-relaxed cursor-pointer select-none">
                        <strong className="text-white block font-sans text-xs uppercase tracking-wider mb-0.5">Commission & Fee Guarantee Toggle</strong>
                        By submitting this file, I confirm I wish to protect my wholesale assignment spread, alignment premium, or standard listing commission. Hershtik Capital supports broker fees fully.
                      </label>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Additional Notes / Access Instructions</label>
                      <textarea
                        name="notes"
                        rows={3}
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Provide details such as lockbox coordinates, tenure state, or specific distressed situations..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-sm text-xs px-3.5 py-2.5 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <button
                    id="submit-property-form-btn"
                    type="submit"
                    className="w-full py-4 bg-amber-500 text-slate-950 font-sans font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-amber-400 transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Deploy Asset Data to Acquisitions Desk</span>
                  </button>

                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6 py-6 text-center"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <Check className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-sans font-bold text-white">Deal Successfully Logged</h3>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      Thank you. Your property submission has been mapped under Ticket ID <strong className="text-amber-400 font-mono">{successDealId}</strong>. A capital technician has earmarked your files for 24-hour review.
                    </p>
                  </div>

                  <div className="bg-slate-950 p-5 rounded-sm border border-slate-850 max-w-md mx-auto text-left text-xs font-mono space-y-1 text-slate-400">
                    <div><span className="text-slate-650">TICKET:</span> {successDealId}</div>
                    <div><span className="text-slate-650">STATION:</span> Dallas/Nashville Buying Desk</div>
                    <div><span className="text-slate-650">ASSET:</span> {formData.address}, {formData.city}, {formData.state}</div>
                    <div><span className="text-slate-650">EST. RATIO:</span> ${Number(formData.askingPrice).toLocaleString()} Asking</div>
                    <div><span className="text-slate-650">PROTECTED:</span> {formData.hasCommissionProtected ? 'YES' : 'NO'}</div>
                  </div>

                  <div className="pt-4 flex justify-center space-x-4">
                    <button
                      onClick={resetForm}
                      className="px-5 py-2.5 bg-slate-950 border border-slate-800 text-slate-300 rounded-sm text-xs uppercase tracking-wider font-semibold hover:text-white hover:border-slate-700 transition-all"
                    >
                      Submit Another Deal
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

      {/* Persistent Client Deal Ledger (Shows in-session listings beautifully!) */}
      {submissions.length > 0 && (
        <section className="bg-slate-900 border border-slate-800 rounded-sm p-8 space-y-6">
          <div>
            <h3 className="text-white text-base font-sans font-bold uppercase tracking-wider flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-full inline-block animate-pulse" />
              <span>Your Session Pipeline Ledger</span>
            </h3>
            <p className="text-xs text-slate-400">
              The properties you have logged during this browser session. Live tracking status.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-500 font-mono uppercase tracking-wider">
                  <th className="py-3 px-4 font-normal">Ticket ID</th>
                  <th className="py-3 px-4 font-normal">Address</th>
                  <th className="py-3 px-4 font-normal">Price/ARV</th>
                  <th className="py-3 px-4 font-normal">Submitter</th>
                  <th className="py-3 px-4 font-normal">Commission</th>
                  <th className="py-3 px-4 font-normal text-right">Acquisition State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300 font-sans">
                {submissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-950/40 transition-colors">
                    <td className="py-4 px-4 font-mono font-semibold text-amber-500">{sub.id}</td>
                    <td className="py-4 px-4 font-medium">
                      {sub.address}, {sub.city}, {sub.state} {sub.zipCode}
                    </td>
                    <td className="py-4 px-4 font-mono">
                      ${sub.askingPrice.toLocaleString()} 
                      {sub.estimatedArv && ` / $${sub.estimatedArv.toLocaleString()} ARV`}
                    </td>
                    <td className="py-4 px-4">
                      {sub.submitterName} <span className="text-slate-500 text-[10px] uppercase block font-mono">{sub.submitterRole}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono ${
                        sub.hasCommissionProtected 
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                          : 'bg-slate-850 text-slate-505'
                      }`}>
                        {sub.hasCommissionProtected ? 'PROTECTED' : 'STANDARD'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 font-mono text-[10px] tracking-wider uppercase border border-amber-500/15">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
                        <span>24h Underwriting Desk Review</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

    </div>
  );
}
