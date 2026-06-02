/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TargetCriteria, InvestmentCriteria, MarketMetric } from './types';

export const VALUE_PROPS = [
  {
    id: 'fast-closings',
    title: 'Fast Closings (As-Is)',
    description: 'We buy properties as-is. No hassle, no mandatory repair lists, and zero transaction delays.',
    shortLabel: 'Speed & Certainty',
    icon: 'Lightning'
  },
  {
    id: 'cash-financing',
    title: 'Institutional Cash Liquidity',
    description: 'Fully funded transactions bypass conventional bank approvals, inspections, and retail mortgage delays.',
    shortLabel: '100% Cash Purchase',
    icon: 'Briefcase'
  },
  {
    id: 'broker-protection',
    title: 'Broker & Agent Commission Protection',
    description: 'We respect and aggressively protect your commissions and fees. Double-end your deals with an agile partner.',
    shortLabel: 'Commissions Protected',
    icon: 'ShieldCheck'
  }
];

export const BUYING_CRITERIA: TargetCriteria[] = [
  {
    category: 'Asset Class',
    details: 'Single-Family Residential (SFR). We do not buy multi-tenant towers or retail commercial assets.',
    iconName: 'Home'
  },
  {
    category: 'Target Markets',
    details: 'Dallas-Fort Worth Metroplex (DFW), Texas and Greater Nashville Metro Area, Tennessee.',
    iconName: 'MapPin'
  },
  {
    category: 'Property Profiles',
    details: 'Suburban cosmetic distress, value-add retrofits, short sales, or builder closeout opportunities.',
    iconName: 'Sparkles'
  },
  {
    category: 'Financial Parameters',
    details: '$150,000 to $650,000 acquisition range. Up to 75-80% ARV minus estimated repairs.',
    iconName: 'DollarSign'
  },
  {
    category: 'Deal Flow Type',
    details: 'Off-market wholesale contracts or agent pocket listings. We make decisions in hours.',
    iconName: 'Shuffle'
  }
];

export const MARKET_INSIGHTS = {
  intro: 'Strategic Hubs: Nashville & Dallas-Fort Worth.',
  thesis: 'These Sunbelt metropolitan areas consistently lead the nation in capital growth and occupancy due to three structural tailwinds:',
  threeDs: [
    {
      title: 'Demographics',
      description: 'Unprecedented population inflow driven by low-tax, high-growth employment markets.'
    },
    {
      title: 'Digitization',
      description: 'The expansion of corporate tech clusters and home office models boosts suburban housing demand.'
    },
    {
      title: 'Decarbonization',
      description: 'Next-generation, energy-smart infrastructure attracts resilient enterprise developments.'
    }
  ],
  markets: [
    {
      id: 'dfw',
      name: 'Dallas-Fort Worth (DFW), Texas',
      subtitle: 'The Sunbelt’s Premier Employment Hub',
      description: 'Ranked the #1 US real estate market to watch. Powered by robust corporate corporate expansion and massive population inflow.',
      mitigationTitle: 'Our Strategic Edge: Strict SFR Focus',
      mitigationDescription: 'While multifamily sectors face short-term oversupply, we target single-family detached homes with strong, stable localized rental yield profiles.',
      stats: [
        { label: 'Migration Growth', value: '+5.71%' },
        { label: 'Market Rank', value: '#1 (2025-2026)' },
        { label: 'Asset Focus', value: 'Single-Family Residential' }
      ],
      image: '/src/assets/images/dallas_suburban_home_1780403309887.png'
    },
    {
      id: 'nashville',
      name: 'Nashville, Tennessee',
      subtitle: 'Innovation, Music & Unrivaled Development',
      description: 'An elite magnet for finance, healthcare, and tech hubs paired with an exceptional culture and lifestyle.',
      mitigationTitle: 'Our Strategic Edge: Agile Unit Sourcing',
      mitigationDescription: 'To navigate rising land costs, we buy cosmetic fixing opportunities directly from wholesalers and secure assets below replacement value.',
      stats: [
        { label: 'Legacy Index Rank', value: '#1 Spot (2023-2024)' },
        { label: 'Active Performance', value: 'Top 10 (2025-2026)' },
        { label: 'Acquisition strategy', value: 'Value-Add Refurbish' }
      ],
      image: '/src/assets/images/nashville_craftsman_home_1780403327122.png'
    }
  ]
};

// Demographic Population & Investment Index comparison data for customized SVG charts
export const HISTORICAL_CHART_DATA: MarketMetric[] = [
  { year: '2023', dallasGrowth: 5.1, nashvilleGrowth: 6.2, nationalAverage: 1.8 },
  { year: '2024', dallasGrowth: 5.4, nashvilleGrowth: 6.0, nationalAverage: 1.9 },
  { year: '2025', dallasGrowth: 5.7, nashvilleGrowth: 5.8, nationalAverage: 2.1 },
  { year: '2026', dallasGrowth: 5.9, nashvilleGrowth: 5.6, nationalAverage: 2.0 }
];
