
import React from 'react';
import { CareerWin, WhitePaper, Experience } from './types';

/**
 * EXECUTIVE PORTFOLIO CONSTANTS - AARON WOOD
 * Note: The headshot is now managed via the in-app upload feature 
 * which persists to localStorage for a seamless user experience.
 */
export const AARON_HEADSHOT = './headshot.png'; 

export const CAREER_WINS: CareerWin[] = [
  {
    metric: "83%",
    description: "YoY Revenue Growth",
    context: "Drove massive growth for Raketech's U.S. brands via automated lifecycle programs."
  },
  {
    metric: "180%+",
    description: "ARPU Gains",
    context: "Achieved through predictive segmentation and optimized multi-brand engagement."
  },
  {
    metric: "45%",
    description: "Inventory Turn Improvement",
    context: "Transformed ClearShift Automotive's pricing from intuition-based to algorithmic intelligence."
  },
  {
    metric: "90%",
    description: "Time Reduction in Vendor Due Diligence",
    context: "Implemented an AI-first classification system that turned days of work into minutes."
  }
];

export const COMPETENCIES = [
  "Lifecycle Marketing & CRM Automation",
  "Predictive Analytics & Performance Modeling",
  "Paid Media (Google, Meta, Affiliate)",
  "Conversion Rate Optimization (CRO)",
  "AI-Powered Marketing Workflows",
  "Remote Team Leadership",
  "Brand Strategy & Communications",
  "Braze, Customer.io, SQL, Looker, Tableau"
];

export const WHITE_PAPERS: WhitePaper[] = [
  {
    id: "vendor-diligence",
    title: "AI-Powered Vendor Due Diligence",
    subtitle: "Transforming Strategic Analysis from Days to Minutes",
    impactIcon: "⚡",
    summary: [
      "Traditional vendor analysis is resource-intensive and often inconsistent in depth.",
      "Architected an AI-first system using LLMs to automate classification across 50+ vendor relationships.",
      "Methodology earned the GenAI Innovator Badge for practical application of generative AI."
    ],
    keyOutcomes: [
      "90% reduction in analysis time",
      "Automated vendor classification",
      "CFO-ready insights in minutes"
    ],
    methodology: [
      { step: "Data Ingestion", details: "Aggregated unstructured vendor contracts, SOC2 reports, and service agreements into a centralized text corpus." },
      { step: "Vector Mapping", details: "Used embeddings to cluster vendors by operational risk and service overlap." },
      { step: "Automated Classification", details: "Developed specific prompt chains to identify consolidation opportunities and cost-saving potential." },
      { step: "Reporting", details: "Built a bridge to export findings directly into stakeholder-ready financial dashboards." }
    ]
  },
  {
    id: "marketing-execution",
    title: "Accelerating Marketing Execution Through AI",
    subtitle: "70% Speed Improvement in Email Campaign Development",
    impactIcon: "🚀",
    summary: [
      "Addressed the bottleneck of manual email copywriting across four distinct iGaming brands.",
      "Embedded brand knowledge directly into AI generation workflows using persistent context.",
      "Shifted team focus from tactical production to high-level strategy and optimization."
    ],
    keyOutcomes: [
      "70% reduction in development time",
      "Daily automated generation of variants",
      "100% brand consistency via playbooks"
    ],
    methodology: [
      { step: "Brand Profiling", details: "Coded 4 unique brand 'DNA' profiles into persistent context windows for consistent tone of voice." },
      { step: "Workflow Integration", details: "Automated the handshake between AI copy generation and CRM HTML templates (Braze/Customer.io)." },
      { step: "A/B Testing Loops", details: "Integrated live performance data back into the AI to refine future subject lines and CTA copy." },
      { step: "Strategic Shift", details: "Repurposed 15+ hours/week of creative time toward strategy and data analysis." }
    ]
  },
  {
    id: "algorithmic-dealership",
    title: "The Algorithmic Dealership",
    subtitle: "45% Inventory Turn Improvement via Predictive Analytics",
    impactIcon: "📊",
    summary: [
      "Replaced manual pricing intuition with a predictive inventory modeling system.",
      "Integrated CRM, web analytics, and market data into a unified data warehouse.",
      "Treated vehicle inventory like a dynamic equity market with real-time buy-sell-hold signals."
    ],
    keyOutcomes: [
      "45% improvement in turnover rate",
      "Predictive accuracy within ±10%",
      "Democratized pricing expertise"
    ],
    methodology: [
      { step: "ETL Construction", details: "Created a real-time data pipeline merging CRM sales velocity with national market supply data (vAuto/Cox)." },
      { step: "Bayesian Modeling", details: "Implemented a probability model to predict 'Days to Sale' based on over 100 vehicle attributes." },
      { step: "Dynamic Triggers", details: "Automated price adjustment alerts when market variance exceeded 3% of target margins." },
      { step: "Training", details: "Developed a simplified UI for floor staff to understand pricing logic without needing a math background." }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Head of Marketing",
    company: "Beechwood Enterprises (Bugsy Empire)",
    period: "June 2025 – Present",
    location: "Remote",
    bullets: [
      "Lead marketing strategy for four U.S. iGaming brands (acquisition, retention, revenue).",
      "Directed CRM migration (Braze → Customer.io) with zero data loss.",
      "Managed globally distributed remote teams across U.S., Poland, and Ukraine."
    ]
  },
  {
    role: "Head of Marketing, US",
    company: "Raketech",
    period: "December 2023 – June 2025",
    location: "Remote",
    bullets: [
      "Owned full-funnel strategy; delivered 83% YoY growth and 180% ARPU uplift.",
      "Built automated lifecycle ecosystem improving retention by 32%.",
      "Reduced CAC 18% through predictive modeling and multivariate testing."
    ]
  },
  {
    role: "Chief Marketing Officer",
    company: "ClearShift Automotive",
    period: "March 2020 – December 2023",
    location: "Denver, CO",
    bullets: [
      "Achieved 75%+ revenue growth via lifecycle marketing and paid media scaling.",
      "Developed predictive inventory modeling improving turnover 45%.",
      "Built centralized analytics system integrating CRM, inventory, and sales data."
    ]
  }
];
