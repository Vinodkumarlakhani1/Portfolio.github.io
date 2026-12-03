'use client';

import { useState } from 'react';
import ThreeBackground from '@/components/ThreeBackground';
import { PROFILE, SKILLS, EXPERIENCE, EDUCATION } from '@/data/portfolio';
import { Github, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Home() {
  const [skillFilter, setSkillFilter] = useState('all');
  const filteredSkills = skillFilter === 'all' ? SKILLS : SKILLS.filter((s) => s.cat === skillFilter);

  return (
    <div className="relative min-h-screen">
      <ThreeBackground />

      <header className="fixed top-0 inset-x-0 z-40 border-b border-slate-800/60 bg-slate-950/75 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#home" className="font-bold text-lg">
            Vinod<span className="text-sky-400">.dev</span>
          </a>
          <nav className="hidden md:flex gap-7 text-sm text-slate-300">
            <a href="#skills" className="hover:text-sky-400">Skills</a>
            <a href="#experience" className="hover:text-sky-400">Experience</a>
            <a href="#education" className="hover:text-sky-400">Education</a>
            <a href="#contact" className="hover:text-sky-400">Contact</a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 space-y-24">
        <section id="home" className="space-y-6 pt-8">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-sky-400">
            {PROFILE.location} · Open to Opportunities
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Hi, I&apos;m <span className="text-sky-400">{PROFILE.name}</span>
          </h1>
          <p className="text-xl text-slate-300 font-semibold">{PROFILE.subtitle}</p>
          <p className="text-slate-400 max-w-2xl leading-relaxed">{PROFILE.summary}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm">
              Contact Me <ArrowRight className="w-4 h-4" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-400">
              <Github className="w-5 h-5" />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-400">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </section>

        <section id="skills" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold">Skills &amp; Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {['all', 'frontend', 'styling', 'backend', 'tools'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize ${
                    skillFilter === cat ? 'bg-sky-500 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSkills.map((s) => (
              <div key={s.name} className="rounded-2xl bg-slate-900/70 backdrop-blur border border-slate-800 p-4 flex justify-between items-center">
                <span className="font-semibold text-sm">{s.name}</span>
                <span className="text-xs text-sky-400">{s.level}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="space-y-6">
          <h2 className="text-3xl font-bold">Employment History</h2>
          <div className="space-y-5">
            {EXPERIENCE.map((exp) => (
              <div key={exp.company + exp.period} className="rounded-2xl bg-slate-900/70 backdrop-blur border border-slate-800 p-6 space-y-3">
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold">{exp.role}</h3>
                    <p className="text-sm text-sky-400">{exp.company} · {exp.location}</p>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300 h-fit">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
                  {exp.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="space-y-6">
          <h2 className="text-3xl font-bold">Education</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {EDUCATION.map((ed) => (
              <div key={ed.degree} className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 space-y-1">
                <h3 className="font-bold">{ed.degree}</h3>
                <p className="text-sm text-slate-400">{ed.school}</p>
                <p className="text-xs text-sky-400">{ed.period}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="rounded-3xl bg-slate-900/70 border border-slate-800 p-8 space-y-4">
          <h2 className="text-2xl font-bold">Get In Touch</h2>
          <div className="flex flex-wrap gap-6 text-sm text-slate-300">
            <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-sky-400" /> {PROFILE.email}</span>
            <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-sky-400" /> {PROFILE.phone}</span>
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-sky-400" /> {PROFILE.location}</span>
          </div>
        </section>
      </main>
    </div>
  );
}
