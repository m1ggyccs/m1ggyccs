"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

type Skill = {
  name: string;
  iconSrc: string;
};

const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "TypeScript", iconSrc: "/logo/typescript.svg" },
      { name: "JavaScript", iconSrc: "/logo/javascript.svg" },
      { name: "Python", iconSrc: "/logo/python.svg" },
      { name: "Java", iconSrc: "/logo/java.svg" },
      { name: "C++", iconSrc: "/logo/c++.svg" },
      { name: "SQL", iconSrc: "/logo/sql.svg" },
      { name: "AL", iconSrc: "/logo/AL.svg" },
      { name: "PHP", iconSrc: "/logo/php.svg" },
    ],
  },
  {
    title: "Development",
    skills: [
      { name: "React", iconSrc: "/logo/react.svg" },
      { name: "Next.js", iconSrc: "/logo/nextjs.svg" },
      { name: "Tailwind CSS", iconSrc: "/logo/tailwind.svg" },
      { name: "Framer Motion", iconSrc: "/logo/framer-motion.svg" },
      { name: "Node.js", iconSrc: "/logo/nodejs.svg" },
      { name: "Express", iconSrc: "/logo/express.svg" },
      { name: "REST APIs", iconSrc: "/logo/rest-api.svg" },
      { name: "Full-Stack Development", iconSrc: "/logo/fullstack.svg" },
    ],
  },
  {
    title: "Integrations & ERP",
    skills: [
      { name: "Microsoft 365", iconSrc: "/logo/m365.svg" },
      { name: "Microsoft Teams", iconSrc: "/logo/teams.svg" },
      { name: "Epicor Kinetic", iconSrc: "/logo/epicor.svg" },
      { name: "Power Automate", iconSrc: "/logo/power-automate.svg" },
      { name: "Power Apps", iconSrc: "/logo/power-apps.svg" },
      { name: "Teams Approvals", iconSrc: "/logo/teams-approvals.svg" },
      { name: "Kinetic REST API", iconSrc: "/logo/kinetic-api.svg" },
      { name: "Business Central", iconSrc: "/logo/businesscentral.svg" },
      { name: "NetSuite", iconSrc: "/logo/netsuite.svg" },
      { name: "Odoo Online", iconSrc: "/logo/odoo.svg" },
      { name: "Odoo.sh", iconSrc: "/logo/odoo.svg" },
      { name: "SAP B1", iconSrc: "/logo/sap.svg" },
    ],
  },
  {
    title: "Data & Tools",
    skills: [
      { name: "MS-SQL", iconSrc: "/logo/ms-sql.svg" },
      { name: "PostgreSQL", iconSrc: "/logo/postgresql.svg" },
      { name: "MongoDB", iconSrc: "/logo/mongodb.svg" },
      { name: "Prisma", iconSrc: "/logo/prisma.svg" },
      { name: "Git", iconSrc: "/logo/git.svg" },
      { name: "GitHub", iconSrc: "/logo/github.svg" },
      { name: "RDLC", iconSrc: "/logo/rdlc.svg" },
      { name: "Report Builder", iconSrc: "/logo/report-builder.svg" },
      { name: "VS Code", iconSrc: "/logo/vscode.svg" },
      { name: "Vercel", iconSrc: "/logo/vercel.svg" },
      { name: "Claude Code", iconSrc: "/logo/claude-code.svg" },
      { name: "Claude Skills", iconSrc: "/logo/claude-skills.svg" },
    ],
  },
];

const competencies = [
  "Full-Stack Web Development",
  "System Integrations",
  "ERP Development & Customization",
  "System Troubleshooting & Debugging",
  "Database & Data Handling",
  "Applied Machine Learning",
  "AI-Assisted Development",
];

const groupDecor = [
  {
    iconPath: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
    accent: "bg-teal-500/30",
  },
  {
    iconPath:
      "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
    accent: "bg-teal-500/30",
  },
  {
    iconPath:
      "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01",
    accent: "bg-teal-500/30",
  },
  {
    iconPath:
      "M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4-3.582 4-8 4-8-1.79-8-4zm0 0v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 12c0 2.21 3.582 4 8 4s8-1.79 8-4",
    accent: "bg-teal-500/30",
  },
];

const SkillItem = React.memo(function SkillItem({
  skill,
  isOddLast,
}: {
  skill: Skill;
  isOddLast: boolean;
}) {
  return (
    <div
      className={`bg-slate-800/80 hover:bg-slate-700 transition-colors transition-transform duration-300 hover:-translate-y-0.5 py-5 px-2 rounded-2xl flex flex-col items-center justify-center text-center gap-3 border border-slate-700/50 shadow-md cursor-default will-change-transform ${
        isOddLast ? "col-span-2 justify-self-center w-[calc((100%-1rem)/2)]" : ""
      }`}
    >
      <Image
        src={skill.iconSrc}
        alt={skill.name}
        width={32}
        height={32}
        sizes="32px"
        unoptimized
        loading="lazy"
        className="w-8 h-8"
      />
      <span className="text-sm font-semibold text-slate-300 font-mono">{skill.name}</span>
    </div>
  );
});

export default function Skills() {
  return (
    <motion.section id="skills" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="py-24 md:py-28 relative z-10 border-b border-slate-800/50 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl md:text-4xl font-bold mb-16 text-center text-slate-100 font-mono">Technical Stack</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-700/50 bg-slate-900/70 rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden mb-12">
          {skillGroups.map((group, groupIdx) => (
            <div
              key={group.title}
              className="flex flex-col items-center px-6 py-10 hover:bg-slate-800/30 transition-colors duration-500"
              style={{ contentVisibility: "auto", containIntrinsicSize: "450px" }}
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-teal-400 mb-6 shadow-lg shadow-black/50">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d={groupDecor[groupIdx].iconPath}
                  />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-teal-400 font-mono mb-2">{group.title}</h4>
              <div className={`w-12 h-1 rounded-full mb-10 ${groupDecor[groupIdx].accent}`}></div>
              <div className="grid grid-cols-2 gap-4 w-full">
                {group.skills.map((skill, idx, arr) => (
                  <SkillItem
                    key={skill.name}
                    skill={skill}
                    isOddLast={idx === arr.length - 1 && arr.length % 2 !== 0}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8">
          <h4 className="text-lg font-bold text-slate-400 font-mono mb-6 text-center">Core Competencies</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {competencies.map((competency) => (
              <div key={competency} className="bg-slate-800/50 border border-slate-700/50 px-5 py-2.5 rounded-full text-sm font-medium text-teal-300 hover:bg-slate-700 cursor-default">{competency}</div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}