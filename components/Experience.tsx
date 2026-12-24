"use client";

import React from 'react';
import Image from 'next/image';
import { motion, Variants } from "framer-motion";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function Experience() {
  return (
    <motion.section id="experience" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="bg-slate-900/50 py-24 md:py-28 border-b border-slate-800/50 relative z-10 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-12 flex items-center gap-3 text-slate-100 font-mono"><span className="text-teal-500">#</span> Professional Experience</h3>
        <div className="relative border-l border-slate-800 ml-3 md:ml-4 space-y-12">
          <div className="relative pl-8 md:pl-0">
            <div className="hidden md:block absolute w-4 h-4 bg-teal-500 rounded-full -left-[8.5px] top-6 ring-4 ring-slate-950"></div>
            <div className="md:ml-8 bg-slate-900/40 p-8 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors shadow-lg">
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 shrink-0 bg-white rounded-xl p-1.5 border border-slate-700 shadow-md flex items-center justify-center overflow-hidden">
                  <Image src="/mustard-seed.jpg" alt="Mustard Seed Logo" width={64} height={64} sizes="64px" className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="text-xl md:text-2xl text-teal-400 font-semibold"><a href="https://www.mseedsystems.com/" target="_blank" rel="noreferrer" aria-label="Mustard Seed Systems Corporation website (opens in a new tab)" className="hover:text-teal-300 hover:underline">Mustard Seed Systems Corporation</a></p>
                </div>
              </div>

              <div className="space-y-7">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">
                  <div>
                    <h4 className="text-2xl font-bold text-slate-100">Technical Consultant</h4>
                    <p className="text-slate-500 font-mono text-sm mt-1">Full-time</p>
                  </div>
                  <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-800/80 text-slate-400 text-sm border border-slate-700 whitespace-nowrap font-mono">April 2026 – Present</div>
                </div>

                <ul className="mt-5 space-y-4 text-slate-400 leading-relaxed pl-2 md:pl-20">
                  <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Focus on software development, shifting from day-to-day ERP tasks to building and integrating systems.</span></li>
                  <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Develop customizations, workflows, reports, and integrations across Business Central, Epicor Kinetic, NetSuite, Odoo, and SAP Business One.</span></li>
                  <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Troubleshoot application, database, connectivity, authentication, and configuration issues, working with functional teams and clients.</span></li>
                </ul>

                <div className="border-t border-slate-800/70 pt-7">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">
                    <div>
                      <h5 className="text-xl font-bold text-slate-200">Technical Consultant Intern</h5>
                      <p className="text-slate-500 font-mono text-sm mt-1">Full-time</p>
                    </div>
                    <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-800/80 text-slate-400 text-sm border border-slate-700 whitespace-nowrap font-mono">January 2026 – April 2026</div>
                  </div>

                  <p className="mt-5 text-slate-400 leading-relaxed pl-2 md:pl-20">During my internship, I supported ERP development, customization, reporting, testing, and troubleshooting activities. I worked mainly with Microsoft Dynamics 365 Business Central and SAP Business One, assisting with development, reports, database investigation, and client issue resolution.</p>

                  <ul className="mt-5 space-y-4 text-slate-400 leading-relaxed pl-2 md:pl-20">
                    <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Assisted with AL development and Business Central customizations.</span></li>
                    <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Supported RDLC report development and modifications.</span></li>
                    <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Assisted with database investigation and technical troubleshooting.</span></li>
                    <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Supported testing and issue resolution for ERP implementations.</span></li>
                    <li className="flex gap-3"><span className="text-teal-500 mt-1 text-lg">▹</span><span>Worked with technical and functional consultants throughout implementation and support activities.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
