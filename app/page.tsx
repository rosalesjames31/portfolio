"use client";

import { useState } from "react";
import FacebookEmbed from "./FacebookEmbed";
import {
  FaGithub,
  FaFacebook,
  FaEnvelope,
  FaPhone,
  FaLaptopCode,
  FaTools,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Home() {
  const [selectedSample, setSelectedSample] = useState<string | null>(null);
  const [showResume, setShowResume] = useState<boolean>(false);

  return (
    <main className="text-white min-h-screen font-sans selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      
      {/* PRIMARY IMAGE BACKGROUND LAYER */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ 
          backgroundImage: "url('/abstract-coding-programming-banner-background-with-digital-binary-data-gears-digital-pixels_618588-1696.avif')" 
        }}
      >
        {/* Dark overlay blend to protect readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950/95 via-slate-950/90 to-black/95 backdrop-blur-[2px]"></div>
      </div>

      {/* GLOBAL SVG GRADIENT DEFINITIONS (Powers the icon gradients) */}
      <svg className="absolute w-0 h-0" width="0" height="0">
        <linearGradient id="blue-indigo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="emerald-teal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </svg>

      {/* DYNAMIC BACKGROUND AMBIENT GLOWS */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none z-10 [animation:pulse_6s_ease-in-out_infinite]"></div>
      <div className="absolute top-[30%] right-[-10%] w-[700px] h-[700px] rounded-full bg-indigo-600/10 blur-[160px] pointer-events-none z-10"></div>
      <div className="absolute bottom-[-5%] left-[5%] w-[600px] h-[600px] rounded-full bg-emerald-600/5 blur-[140px] pointer-events-none z-10"></div>

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative z-20">
        {/* Profile Image with Dynamic Rotating Aura */}
        <div className="mb-8 relative group">
          <div className="absolute inset-[-6px] bg-gradient-to-tr from-blue-600 via-indigo-500 to-teal-400 rounded-full blur-xl opacity-75 group-hover:opacity-100 group-hover:scale-105 transition duration-700 [animation:spin_12s_linear_infinite]"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 via-indigo-500 to-teal-400 rounded-full border-2 border-white/10 z-10"></div>
          <img
            src="/1778274097124.jpg"
            alt="James Carlo Rosales Profile"
            className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-zinc-950 relative z-20 shadow-2xl"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-100 to-zinc-400 tracking-tight py-1">
          James Carlo R. Rosales
        </h1>

        <p className="text-lg md:text-2xl font-medium tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-400 mb-4 max-w-3xl">
          Full Stack - Flutter Developer & IT Specialist
        </p>

        <div className="flex items-center gap-2 text-zinc-400 text-sm md:text-base mb-10 bg-zinc-900/60 px-4 py-2 rounded-full border border-zinc-800/80 backdrop-blur-sm">
          <FaMapMarkerAlt className="text-sm" style={{ fill: "url(#blue-indigo-gradient)" }} />
          <span>Cebu City, Philippines</span>
        </div>

        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="#resume"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-xl shadow-blue-600/20 hover:shadow-indigo-500/40 transform hover:-translate-y-1"
          >
            View Resume
          </a>

          <a
            href="#projects"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 shadow-xl shadow-blue-600/20 hover:shadow-indigo-500/40 transform hover:-translate-y-1"
          >
            View Projects
          </a>

          <a
            href="#experience"
            className="border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800/50 hover:border-zinc-600 px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 backdrop-blur-md transform hover:-translate-y-1 shadow-lg"
          >
            Experience & Services
          </a>
        </div>
      </section>

      {/* ABOUT & EDUCATION SECTION */}
      <section className="py-20 px-6 max-w-5xl mx-auto relative z-20">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* About Column */}
          <div className="md:col-span-2 bg-gradient-to-b from-zinc-900/50 to-zinc-950/30 p-8 md:p-10 rounded-3xl border border-zinc-800/60 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
            <div>
              <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                About Me
              </h2>
              <p className="text-zinc-300 leading-8 text-base md:text-lg font-light">
                Passionate and highly technical professional with a Bachelor of Science in Industrial Technology, majoring in Computer Technology. 
                I bring an extensive background that bridges mobile and web software engineering with robust, real-world hardware troubleshooting, network configurations, 
                and specialized technical support.
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-zinc-800/60 text-zinc-400 text-sm">
              <span className="font-semibold text-zinc-300">Languages:</span> English, Filipino
            </div>
          </div>

          {/* Education Column */}
          <div className="bg-gradient-to-b from-zinc-900/50 to-zinc-950/30 p-8 rounded-3xl border border-zinc-800/60 backdrop-blur-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
            <h2 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400">
              Education
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-zinc-200">BS in Industrial Technology</h4>
                <p className="text-[11px] text-indigo-400 font-medium">Major in Computer Technology</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">Cebu Technological University - Main Campus</p>
                <p className="text-[10px] text-zinc-500">June 2015 - July 2021</p>
              </div>
              <div className="pt-3 border-t border-zinc-900">
                <h4 className="text-sm font-semibold text-zinc-200">Secondary Education</h4>
                <p className="text-[11px] text-zinc-400">Cebu Institute of Technology - University</p>
                <p className="text-[10px] text-zinc-500">June 2011 - March 2015</p>
              </div>
              <div className="pt-3 border-t border-zinc-900">
                <h4 className="text-sm font-semibold text-zinc-200">Elementary Education</h4>
                <p className="text-[11px] text-zinc-400">Punta Princesa Elementary School</p>
                <p className="text-[10px] text-zinc-500">June 2009 - March 2011</p>
              </div>
              <div className="pt-3 border-t border-zinc-900">
                <h4 className="text-sm font-semibold text-zinc-200">Primary Education</h4>
                <p className="text-[11px] text-zinc-400">Tomas Oppus Central School</p>
                <p className="text-[10px] text-zinc-500">June 2004 - March 2009</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 bg-zinc-950/40 border-t border-b border-zinc-900/50 backdrop-blur-md relative z-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Professional Experience
          </h2>

          <div className="space-y-8">
            {/* Job 1: MUVR */}
            <div className="bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 border border-zinc-800/60 rounded-2xl p-8 hover:border-blue-500/40 transition-all duration-500 shadow-xl hover:shadow-blue-950/20 group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors duration-300">
                  Flutter Developer — MUVR Technologies Inc.
                </h3>
                <span className="text-sm px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 font-medium whitespace-nowrap self-start md:self-center">
                  Dec 2025 - Apr 2026
                </span>
              </div>
              <p className="text-xs text-zinc-500 mb-4 italic">Wilmington, DE, United States (Remote Work - Night Shift)</p>
              <ul className="list-disc ml-6 text-zinc-400 space-y-2 text-sm leading-relaxed">
                <li>Complete lifecycle management of iOS and Android production deployments, app signing protocols, automated release builds, and crucial maintenance hotfixes directly onto the Apple App Store and Google Play Store.</li>
                <li>Architected full features across dual ecosystems: an on-demand logistics/moving <span className="text-zinc-200 font-medium">Customer App</span> featuring dynamic pricing, chat, secure gateways, and map streams, and a specialized <span className="text-zinc-200 font-medium">Driver App</span> implementing real-time request dispatches, live route navigation workflows, earnings tracking dashboards, and push notifications.</li>
                <li>Integrated Net Promoter Score (NPS) loops and App Native Review modules to capture user insights and drive performance iteration.</li>
              </ul>
            </div>

            {/* Job 2: KODA */}
            <div className="bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 border border-zinc-800/60 rounded-2xl p-8 hover:border-blue-500/40 transition-all duration-500 shadow-xl hover:shadow-blue-950/20 group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors duration-300">
                  Software Engineer — KODA Kollectiv Inc.
                </h3>
                <span className="text-sm px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 font-medium whitespace-nowrap self-start md:self-center">
                  Sep 2022 - Dec 2025
                </span>
              </div>
              <p className="text-xs text-zinc-500 mb-4 italic">Benedicto IT Center, Mandaue City, Cebu</p>
              <ul className="list-disc ml-6 text-zinc-400 space-y-2 text-sm leading-relaxed">
                <li>Designed responsive multi-platform frontends utilizing Flutter cross-platform architecture, handling client-side validations, state management, and robust RESTful API parsing.</li>
                <li>Supervised end-to-end mobile build compilation pipelines and credential signing tasks required for clean application submissions on App Store Connect and Google Play Console platforms.</li>
              </ul>
            </div>

            {/* Job 3: DILG Contact Tracer */}
            <div className="bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 border border-zinc-800/60 rounded-2xl p-8 hover:border-zinc-700/60 transition-all duration-500 shadow-xl group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <h3 className="text-xl font-bold text-zinc-300 group-hover:text-zinc-200">
                  Contact Tracer — Department of the Interior and Local Government (DILG)
                </h3>
                <span className="text-xs px-3 py-1 bg-zinc-800 text-zinc-400 rounded-full border border-zinc-700 font-medium whitespace-nowrap self-start md:self-center">
                  June 2020 - Aug 2022
                </span>
              </div>
              <ul className="list-disc ml-6 text-zinc-400 space-y-2 text-sm">
                <li>Encoded critical medical data mapping vectors and cross-coordinated field operations for vaccination drives across multiple city barangays.</li>
                <li>Maintained high-integrity resident information systems logs during emergency health response frameworks.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RESUME SECTION */}
      <section id="resume" className="py-24 px-6 bg-zinc-950/30 border-t border-b border-zinc-900/50 backdrop-blur-md relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                Resume
              </h2>
              <p className="text-zinc-400 max-w-3xl text-sm md:text-base">
                Professional summary, core competencies, and recent career achievements in one place for hiring, consulting, or technical collaboration.
              </p>
            </div>
            <a
              onClick={() => setShowResume(true)}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-blue-700/20 cursor-pointer"
            >
              Contact for full resume
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 border border-zinc-800/60 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-5 text-white">Professional Summary</h3>
              <p className="text-zinc-400 leading-8 text-sm md:text-base">
                Accomplished Flutter developer and computer technology specialist with deep experience in mobile and web application delivery, production release pipelines, device repair,
                and technical operations. I combine software architecture skills with practical hardware/service engineering to deliver reliable, production-ready solutions.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-zinc-950/70 border border-zinc-800/70 p-5">
                  <h4 className="text-sm uppercase tracking-[0.25em] text-zinc-400 mb-3">Core Skills</h4>
                  <ul className="text-zinc-300 text-sm space-y-2">
                    <li>Flutter / Dart</li>
                    <li>REST APIs / Firebase</li>
                    <li>CI/CD & app store releases</li>
                    <li>UX-focused mobile UI</li>
                    <li>Hardware diagnostics</li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-zinc-950/70 border border-zinc-800/70 p-5">
                  <h4 className="text-sm uppercase tracking-[0.25em] text-zinc-400 mb-3">Tools & Technologies</h4>
                  <ul className="text-zinc-300 text-sm space-y-2">
                    <li>Git / GitHub</li>
                    <li>Firebase / Firestore</li>
                    <li>App Store Connect</li>
                    <li>Google Play Console</li>
                    <li>Windows / macOS repair</li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-zinc-950/70 border border-zinc-800/70 p-5">
                  <h4 className="text-sm uppercase tracking-[0.25em] text-zinc-400 mb-3">Basic Knowledge</h4>
                  <ul className="text-zinc-300 text-sm space-y-2">
                    <li>TypeScript</li>
                    <li>React</li>
                    <li>HTML</li>
                    <li>Laravel</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 border border-zinc-800/60 rounded-3xl p-8">
                <h3 className="text-2xl font-semibold mb-5 text-white">Career Highlights</h3>
                <ul className="text-zinc-400 list-disc ml-5 space-y-3 text-sm leading-relaxed">
                  <li>Delivered mission-critical mobile products for MUVR Technologies with live customer and driver applications.</li>
                  <li>Maintained mobile build pipelines and production deployment workflows for iOS and Android releases.</li>
                  <li>Designed multi-platform solutions used in e-learning, booking, and event scanning systems.</li>
                  <li>Supported field operations, troubleshooting, and emergency response systems for DILG contact tracing.</li>
                </ul>
              </div>
              <div className="bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 border border-zinc-800/60 rounded-3xl p-8">
                <h3 className="text-2xl font-semibold mb-5 text-white">Resume Details</h3>
                <div className="text-zinc-400 text-sm space-y-4">
                  <p><span className="font-semibold text-zinc-300">Name:</span> James Carlo R. Rosales</p>
                  <p><span className="font-semibold text-zinc-300">Location:</span> Cebu City, Philippines</p>
                  <p><span className="font-semibold text-zinc-300">Email:</span> rosales.jamescarlo31@gmail.com</p>
                  <p><span className="font-semibold text-zinc-300">Phone:</span> +63 931 060 6090</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 relative z-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Featured Projects
          </h2>
          <p className="text-zinc-400 mb-12 max-w-2xl text-sm md:text-base">
            Mobile and web applications built from code to production deployment.
          </p>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Project 1 */}
            <div className="bg-gradient-to-b from-zinc-900/60 to-zinc-950/80 border border-zinc-800/50 rounded-2xl p-6 hover:scale-[1.03] hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-950/30 transition-all duration-300 backdrop-blur-md group flex flex-col justify-between">
              <div>
                <FaLaptopCode className="text-4xl mb-4" style={{ fill: "url(#blue-indigo-gradient)" }} />
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-blue-400 transition-colors duration-300">E-Learning App</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  An advanced educational hub featuring secure client-side user authentication modules, instant real-time video call, and clean UI configurations.
                </p>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-4">
                  <div
                    className="relative rounded-3xl overflow-hidden border border-zinc-800/50 shadow-xl shadow-zinc-950/20 cursor-pointer group"
                    onClick={() => setSelectedSample("/e-learning-home.png")}
                  >
                    <img
                      src="/e-learning-home.png"
                      alt="E-Learning app home screen preview"
                      className="w-full h-28 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div
                    className="relative rounded-3xl overflow-hidden border border-zinc-800/50 shadow-xl shadow-zinc-950/20 cursor-pointer group"
                    onClick={() => setSelectedSample("/e-learning-video-call.png")}
                  >
                    <img
                      src="/e-learning-video-call.png"
                      alt="E-Learning app video call screen preview"
                      className="w-full h-28 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div
                    className="relative rounded-3xl overflow-hidden border border-zinc-800/50 shadow-xl shadow-zinc-950/20 cursor-pointer group"
                    onClick={() => setSelectedSample("/e-learning-teachers.png")}
                  >
                    <img
                      src="/e-learning-teachers.png"
                      alt="E-Learning app teachers screen preview"
                      className="w-full h-28 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div
                    className="relative rounded-3xl overflow-hidden border border-zinc-800/50 shadow-xl shadow-zinc-950/20 cursor-pointer group"
                    onClick={() => setSelectedSample("/e-learning-lessons.png")}
                  >
                    <img
                      src="/e-learning-lessons.png"
                      alt="E-Learning app lessons screen preview"
                      className="w-full h-28 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="text-zinc-400 text-xs">Tap any image to view fullscreen.</div>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] text-indigo-300 font-medium pt-4 border-t border-zinc-900">
                <span>Flutter</span> • <span>100ms API (Video/Audio)</span> • <span>HyperPay</span> • <span>Stripe</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-gradient-to-b from-zinc-900/60 to-zinc-950/80 border border-zinc-800/50 rounded-2xl p-6 hover:scale-[1.03] hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-950/30 transition-all duration-300 backdrop-blur-md group flex flex-col justify-between">
              <div>
                <FaLaptopCode className="text-4xl mb-4" style={{ fill: "url(#blue-indigo-gradient)" }} />
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-blue-400 transition-colors duration-300">Resort Booking PWA</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  A high-performance Progressive Web App embedding an immersive host-admin widget controller, enabling immediate real-time website component layout customization.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] text-indigo-300 font-medium pt-4 border-t border-zinc-900">
                <span>Flutter Web</span> • <span>Firebase Auth</span> • <span>Firestore Sync</span>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-gradient-to-b from-zinc-900/60 to-zinc-950/80 border border-zinc-800/50 rounded-2xl p-6 hover:scale-[1.03] hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-950/30 transition-all duration-300 backdrop-blur-md group flex flex-col justify-between">
              <div>
                <FaLaptopCode className="text-4xl mb-4" style={{ fill: "url(#blue-indigo-gradient)" }} />
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-blue-400 transition-colors duration-300">Ticket Scanner App</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  A critical event utility implementing multi-tier role permissions and optical camera tracking loops capable of processing scanning checks completely offline.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] text-indigo-300 font-medium pt-4 border-t border-zinc-900">
                <span>QR/Barcode API</span> • <span>Offline Cache Sync</span> • <span>Firestore</span>
              </div>
            </div>

            {/* Project 4 */}
            <div className="bg-gradient-to-b from-zinc-900/60 to-zinc-950/80 border border-zinc-800/50 rounded-2xl p-6 hover:scale-[1.03] hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-950/30 transition-all duration-300 backdrop-blur-md group flex flex-col justify-between">
              <div>
                <FaLaptopCode className="text-4xl mb-4" style={{ fill: "url(#blue-indigo-gradient)" }} />
                <h3 className="text-2xl font-semibold mb-3 group-hover:text-blue-400 transition-colors duration-300">Mover App</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                  Driver/Customer logistics app with live route tracking, pickup delivery workflows, and in-app dispatch notifications.
                </p>

                <div className="grid gap-3 sm:grid-cols-3 mb-4">
                  <div
                    className="relative rounded-3xl overflow-hidden border border-zinc-800/50 shadow-xl shadow-zinc-950/20 cursor-pointer group"
                    onClick={() => setSelectedSample("/mover-home.png")}
                  >
                    <img
                      src="/mover-home.png"
                      alt="Mover app home screen preview"
                      className="w-full h-28 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div
                    className="relative rounded-3xl overflow-hidden border border-zinc-800/50 shadow-xl shadow-zinc-950/20 cursor-pointer group"
                    onClick={() => setSelectedSample("/mover-map.png")}
                  >
                    <img
                      src="/mover-map.png"
                      alt="Mover app map screen preview"
                      className="w-full h-28 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div
                    className="relative rounded-3xl overflow-hidden border border-zinc-800/50 shadow-xl shadow-zinc-950/20 cursor-pointer group"
                    onClick={() => setSelectedSample("/mover-track.png")}
                  >
                    <img
                      src="/mover-track.png"
                      alt="Mover app tracking screen preview"
                      className="w-full h-28 object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="text-zinc-400 text-xs">Tap any image to view fullscreen.</div>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] text-indigo-300 font-medium pt-4 border-t border-zinc-900">
                <span>Flutter</span> • <span>Geo GPS</span> • <span>Realtime Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedSample ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setSelectedSample(null)}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedSample(null);
            }}
            className="absolute top-4 right-4 rounded-full bg-black/70 px-4 py-2 text-3xl font-bold text-white shadow-lg shadow-black/50 hover:bg-black/90"
            aria-label="Close fullscreen sample"
          >
            ×
          </button>
          <div onClick={(event) => event.stopPropagation()}>
            <img
              src={selectedSample}
              alt="Fullscreen E-Learning app sample preview"
              className="max-w-[90vw] max-h-[90vh] rounded-3xl border border-white/10 object-contain shadow-2xl bg-zinc-950"
            />
          </div>
        </div>
      ) : null}

      {/* RESUME PDF MODAL */}
      {showResume ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setShowResume(false)}
        >
          <div className="w-full max-w-4xl h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center justify-between">
              <h2 className="text-white font-semibold text-lg">My Resume</h2>
              <button
                type="button"
                onClick={() => setShowResume(false)}
                className="text-white hover:bg-white/20 rounded-lg px-3 py-1 transition-all text-2xl font-bold"
                aria-label="Close resume"
              >
                ×
              </button>
            </div>
            
            {/* PDF Viewer */}
            <div className="flex-1 overflow-auto bg-gray-100">
              <iframe
                src="/resume.pdf#toolbar=1&navpanes=0&scrollbar=1"
                className="w-full h-full border-none"
                title="James Carlo R. Rosales Resume"
              />
            </div>
            
            {/* Footer Actions */}
            <div className="bg-gray-50 p-4 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm text-gray-600">James Carlo R. Rosales - Resume</p>
              <a
                href="/resume.pdf"
                download="James_Carlo_Rosales_Resume.pdf"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {/* TECHNICAL SERVICES SECTION */}
      <section className="py-24 px-6 bg-zinc-950/40 border-t border-b border-zinc-900/50 backdrop-blur-md relative z-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Technical & Engineering Services
          </h2>
          <p className="text-zinc-400 mb-12 max-w-2xl text-sm md:text-base">
            Providing commercial and home-service diagnostics, system restoration, and structural device solutions.
          </p>

          {/* Banner Layout Box */}
          <div className="mb-14 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl relative group p-[2px] bg-zinc-900">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-transparent to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img 
              src="/654770856_122101485891019611_8700270549750714192_n.jpg" 
              alt="Yamyam's Mobile Tech & Moto Repair Services Banner" 
              className="w-full h-auto object-cover rounded-2xl transform group-hover:scale-[1.005] transition duration-500 relative z-10"
            />
          </div>


          {/* Facebook Posts Gallery */}
          <div className="mb-14">
            <h3 className="text-2xl font-bold mb-8 text-zinc-300">Recent Work & Updates</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid0EDnB4PmA44yYAHntsmHwHr9UCUTjBR93HXDBhgQZrZeKKECrXmJpxjHcv1nF4P3Gl" width="100%" />

              <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid02sdtjJPCcFgMvMPK8uznC2zpmupa92zAchoZDMGpLCp4DCZamVrkVWu8QSHsoHGkBl" width="100%" />
              <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid02e7mGmECnZTe6j7gKBRkeJDRBP5b8QAhc4UimbE2t45mJ5zuZwnDfAzNm7dSRMFcgl" width="100%" />
              <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid02mWQvqTu6a4HVpAksfbzPa4dZvTyV68tdVAitr2AU21T81D4Xqt2n3XeLDC5CW6uxl" width="100%" />
              <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid021e35gwiwFur5B4Zu56v2kAV68nQ1wUTLY42Lsv2xW9xReVBiqprPSk93aKpX8Qhjl" width="100%" />
              <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid02x5X5LUcxH22qDAZPhrzpM7bvmzh3gXX4MuADPXFkaFkSXo5H7ByZKZx9UXiiAjZvl" width="100%" />
              <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid024WN3hcBhAU4Cg6YSmmvNBc8aav6uRuX9sgp2gpTejijfw9WwQNsBxJSj8cUFWE5Ml" width="100%" />
              <FacebookEmbed href="https://www.facebook.com/yamyamMobileTechMotoRepair/posts/pfbid06DXXKck7iVUxtbxNxVJC7BPDUh3jEpUAcRooag5UHGtrsmUqAc7TeA8wtLzddEfMl" width="100%" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* PC Repair Card */}
            <div className="bg-gradient-to-b from-zinc-900/50 to-zinc-950/80 border border-zinc-800/50 rounded-2xl p-8 backdrop-blur-md hover:border-emerald-500/30 transition-all duration-300">
              <FaTools className="text-4xl mb-5" style={{ fill: "url(#emerald-teal-gradient)" }} />
              <h3 className="text-2xl font-bold mb-4 text-white">PC & Laptop Engineering</h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="hover:text-zinc-200 transition-colors">• Hardware Upgrades (High-speed NVMe/SATA SSDs & RAM).</li>
                <li className="hover:text-zinc-200 transition-colors">• Component Replacement (Keyboards, Thermal Modules, Batteries, LCD).</li>
                <li className="hover:text-zinc-200 transition-colors">• OS Installation & Initialization (Windows/macOS Formatting, Tweaking, System Optimization).</li>
                <li className="hover:text-zinc-200 transition-colors">• Preventive Maintenance (Complete Deep-Cleaning, Dust extractions, and System Testing).</li>
              </ul>
            </div>

            {/* Mobile & Moto Repair Card */}
            <div className="bg-gradient-to-b from-zinc-900/50 to-zinc-950/80 border border-zinc-800/50 rounded-2xl p-8 backdrop-blur-md hover:border-emerald-500/30 transition-all duration-300">
              <FaTools className="text-4xl mb-5" style={{ fill: "url(#emerald-teal-gradient)" }} />
              <h3 className="text-2xl font-bold mb-4 text-white">Mobile & Moto Care</h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="hover:text-zinc-200 transition-colors">• Precision Mobile Repairs (LCD Screen Restorations & Battery Swap Calibration).</li>
                <li className="hover:text-zinc-200 transition-colors">• Software Management (Firmware flashing, Stuck-Boot recoveries, and OS Updates).</li>
                <li className="hover:text-zinc-200 transition-colors">• Moto Care Services (CVT Cleaning, Internal Brake Purges, and Oil Change Optimization).</li>
                <li className="hover:text-zinc-200 transition-colors">• General PMS Maintenance (Full Technical Diagnostic Inspections).</li>
              </ul>
            </div>
          </div>
          
          {/* Print Sub-Banner */}
          <div className="mt-6 text-center text-xs md:text-sm text-zinc-500 font-mono tracking-widest border border-dashed border-zinc-800 p-4 rounded-xl bg-zinc-950/40">
             ** COMMERCIAL VALUE-ADDED SUPPORT: ALSO DO PRINT • SCAN • XEROX SERVICES **
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Let's Connect
          </h2>
          <p className="text-zinc-400 mb-12 text-sm"> Reach out for consultations, developer roles, or professional engineering requests. </p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {/* Email */}
            <div className="flex items-center gap-4 bg-gradient-to-r from-zinc-900/60 to-zinc-950/80 p-4 rounded-xl border border-zinc-800/60 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-950/30 transition duration-300 group">
              <FaEnvelope className="text-xl shrink-0 group-hover:scale-110 transition-transform" style={{ fill: "url(#blue-indigo-gradient)" }} />
              <div className="text-left min-w-0">
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Direct Email</p>
                <span className="block truncate text-zinc-300 text-sm font-medium">rosales.jamescarlo31@gmail.com</span>
              </div>
            </div>

            {/* Phone / Whatsapp */}
            <div className="flex items-center gap-4 bg-gradient-to-r from-zinc-900/60 to-zinc-950/80 p-4 rounded-xl border border-zinc-800/60 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-950/30 transition duration-300 group">
              <FaPhone className="text-xl shrink-0 group-hover:scale-110 transition-transform" style={{ fill: "url(#blue-indigo-gradient)" }} />
              <div className="text-left">
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">WhatsApp / Call</p>
                <span className="block text-zinc-300 text-sm font-medium">+63 931 060 6090</span>
              </div>
            </div>

            {/* Facebook Page */}
            <div className="flex items-center gap-4 bg-gradient-to-r from-zinc-900/60 to-zinc-950/80 p-4 rounded-xl border border-zinc-800/60 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-950/30 transition duration-300 group sm:col-span-2">
              <FaFacebook className="text-xl shrink-0 group-hover:scale-110 transition-transform" style={{ fill: "url(#blue-indigo-gradient)" }} />
              <div className="text-left min-w-0 w-full">
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Official Business Page</p>
                <a
                  href="https://www.facebook.com/yamyamMobileTechMotoRepair"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-zinc-300 hover:text-blue-400 text-sm font-medium transition-all truncate"
                >
                  facebook.com/yamyamMobileTechMotoRepair
                </a>
              </div>
            </div>

            {/* GitHub Link */}
            <a 
              href="https://github.com/rosalesjames31"
              target="_blank"
              rel="noopener noreferrer" 
              className="flex items-center gap-4 bg-gradient-to-r from-zinc-900/60 to-zinc-950/80 p-4 rounded-xl border border-zinc-800/60 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-950/30 transition duration-300 group sm:col-span-2 justify-start w-full"
            >
              <FaGithub className="text-xl text-zinc-300 shrink-0 group-hover:scale-110 transition-transform" style={{ fill: "url(#blue-indigo-gradient)" }} />
              <div className="text-left">
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">GitHub Workspace</p>
                <span className="block text-zinc-300 group-hover:text-blue-400 text-sm font-medium transition-all">github.com/rosalesjames31</span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
