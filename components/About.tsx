"use client";

import React from 'react';
import { motion, Variants } from "framer-motion";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function About() {
  return (
    <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="bg-slate-900/50 py-24 md:py-28 border-y border-slate-800 relative z-10 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start text-slate-300 text-lg leading-relaxed">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3 text-slate-100 font-mono"><span className="text-teal-500">#</span> About Me</h3>
            <p>I’m a Software Engineer and full-stack developer with a Computer Science degree from the Technological Institute of the Philippines.</p>
            <p>I build web applications and connect business systems. My background in ERP consulting means I understand the process behind the software, not just the code.</p>
            <p>At Mustard Seed Systems Corporation, my focus has moved from daily ERP tasks to software development, including integrations between enterprise platforms.</p>
          </div>
          <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 shadow-xl self-start w-full">
            <h4 className="text-xl font-semibold text-slate-100 mb-6">Core Engineering Focus</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4"><span className="text-teal-500 mt-1 shrink-0">▹</span><span><strong className="text-slate-200">Full-Stack Development:</strong> Build applications with React, Next.js, Node.js, Express, SQL, and MongoDB.</span></li>
              <li className="flex items-start gap-4"><span className="text-teal-500 mt-1 shrink-0">▹</span><span><strong className="text-slate-200">Systems Integration:</strong> Connect business platforms and automate workflows between them.</span></li>
              <li className="flex items-start gap-4"><span className="text-teal-500 mt-1 shrink-0">▹</span><span><strong className="text-slate-200">ERP Development:</strong> Develop and support solutions on Microsoft Dynamics 365 Business Central, Epicor Kinetic, Oracle NetSuite, Odoo, and SAP Business One.</span></li>
              <li className="flex items-start gap-4"><span className="text-teal-500 mt-1 shrink-0">▹</span><span><strong className="text-slate-200">AI &amp; Computer Vision:</strong> Python computer vision projects, and Anthropic-certified in Claude and Claude Code.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}