import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, MapPin, Phone, Mail, Stars, Sparkles, PlayCircle, Building2, Home, Wrench, Users, MoveRight, ShieldCheck, Timer, Handshake, LineChart, Instagram, Linkedin, Globe } from "lucide-react";
import {Button} from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import FeaturedWork from "./components/FeaturedWork";
import TechXR from "./components/TechXR";
import Metrics from "./components/Metrics";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import PatentedTech from "./components/PatentedTech";
import Guarantees from "./components/Guarantees";
import Team from "./components/Team";



export default function AmenifyLanding() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50 text-neutral-900">
      <Header />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Process />
      <FeaturedWork />
      <TechXR />
      <Metrics />
      <Testimonials />
      <CTA />
      <FAQ />
      <Footer />
      <SEO />
    </main>
  );
}

// ———————————————————————————————————————————
// Header / Nav
// function Header() {
//   const nav = [
//     { label: "Services", href: "#services" },
//     { label: "Work", href: "#work" },
//     { label: "Process", href: "#process" },
//     { label: "Tech (VR/AR/AI)", href: "#tech" },
//     { label: "FAQ", href: "#faq" },
//   ];

//   return (
//     <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-neutral-200">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//         <a href="#" className="flex items-center gap-3 group">
//           <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-bold">A</span>
//           <span className="text-lg font-semibold tracking-tight group-hover:opacity-80">Amenify India</span>
//         </a>

//         <nav className="hidden md:flex items-center gap-8">
//           {nav.map((n) => (
//             <a key={n.href} href={n.href} className="text-sm font-medium text-neutral-700 hover:text-neutral-950 transition-colors">
//               {n.label}
//             </a>
//           ))}
//         </nav>

//         <div className="flex items-center gap-3">
//           <a href="#contact" className="hidden sm:inline-flex">
//             <Button className="rounded-2xl">Free Consult</Button>
//           </a>
//           <Button variant="outline" className="rounded-2xl md:hidden" asChild>
//             <a href="#contact">
//               <ArrowRight className="mr-2 h-4 w-4" /> Contact
//             </a>
//           </Button>
//         </div>
//       </div>
//     </header>
//   );
// }

// // ———————————————————————————————————————————
// // Hero
// function Hero() {
//   return (
//     <section className="relative overflow-hidden">
//       {/* Decorative gradient */}
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-fuchsia-200 blur-3xl opacity-40" />
//         <div className="absolute -bottom-40 left-[-10%] h-[36rem] w-[36rem] rounded-full bg-emerald-200 blur-3xl opacity-40" />
//       </div>

//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           <div>
//             <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-extrabold tracking-tight">
//               Interior Design & Turnkey Execution —
//               <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600">
//                 Delivered On‑Time, On‑Budget.
//               </span>
//             </motion.h1>
//             <p className="mt-5 text-neutral-700 text-lg leading-relaxed">
//               From concept to handover, Amenify India blends <strong>design, engineering, and tech</strong>
//               (3D/VR/AR & AI) to create homes and offices that elevate everyday life across Delhi‑NCR and beyond.
//             </p>

//             <div className="mt-8 flex flex-wrap items-center gap-3">
//               <Button asChild className="rounded-2xl">
//                 <a href="#contact"><Sparkles className="mr-2 h-4 w-4" /> Get a Free Design Consult</a>
//               </Button>
//               <Button asChild variant="outline" className="rounded-2xl">
//                 <a href="#work"><PlayCircle className="mr-2 h-4 w-4" /> Explore Our Work</a>
//               </Button>
//             </div>

//             <ul className="mt-6 flex flex-wrap gap-6 text-sm text-neutral-600">
//               {[
//                 { icon: ShieldCheck, text: "Transparent BOQs & Milestones" },
//                 { icon: Timer, text: "Speed + Quality Execution" },
//                 { icon: Handshake, text: "Single Point of Contact" },
//               ].map(({ icon: Icon, text }) => (
//                 <li key={text} className="flex items-center gap-2"><Icon className="h-4 w-4" />{text}</li>
//               ))}
//             </ul>
//           </div>

//           {/* Hero Visual */}
//           <div className="relative">
//             <div className="aspect-[4/3] w-full rounded-3xl bg-neutral-200 overflow-hidden shadow-xl">
//               {/* Replace src with a real project image */}
//               <img
//                 src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop"
//                 alt="Amenify India — modern living room interior"
//                 className="h-full w-full object-cover"
//               />
//             </div>
//             <motion.div
//               initial={{ opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.3 }}
//               className="absolute -bottom-6 -left-6"
//             >
//               <Card className="rounded-2xl shadow-lg">
//                 <CardContent className="p-4 flex items-center gap-3">
//                   <Stars className="h-5 w-5" />
//                   <div>
//                     <p className="text-sm font-semibold">200+ Homes Delivered</p>
//                     <p className="text-xs text-neutral-600">Across Delhi‑NCR & key cities</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // TrustBar / Logos
// function TrustBar() {
//   const items = ["DLF", "M3M", "Emaar", "ATS", "Sobha", "Vatika"];
//   return (
//     <section className="py-8 border-t border-b border-neutral-200/60 bg-white/60">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <p className="text-center text-xs uppercase tracking-[0.2em] text-neutral-600">Trusted by Residents & Businesses in Premium Communities</p>
//         <div className="mt-4 grid grid-cols-3 md:grid-cols-6 items-center gap-6 opacity-70">
//           {items.map((it) => (
//             <div key={it} className="text-center text-sm font-semibold">{it}</div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Services
// function Services() {
//   const data = [
//     {
//       icon: Home,
//       title: "Residential Interiors",
//       points: ["End‑to‑end design", "Modular kitchen & wardrobes", "Civil, electrical, plumbing"],
//       img: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1600&auto=format&fit=crop",
//     },
//     {
//       icon: Building2,
//       title: "Office & Retail",
//       points: ["Space planning & MEP", "Brand‑led environments", "Acoustics & lighting"],
//       img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
//     },
//     {
//       icon: Wrench,
//       title: "Turnkey Maintenance",
//       points: ["Repairs & renovation", "Annual maintenance", "Quality assurance"],
//       img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop",
//     },
//     {
//       icon: Users,
//       title: "Lifestyle Services",
//       points: ["Cleaning & deep‑clean", "Move‑in readiness", "Smart home setup"],
//       img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop",
//     },
//   ];

//   return (
//     <section id="services" className="py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="md:flex items-end justify-between">
//           <h2 className="text-3xl md:text-4xl font-bold">Services</h2>
//           <p className="mt-3 md:mt-0 text-neutral-600 max-w-xl">Design studio + execution powerhouse. One contract, one team, one on‑time handover.</p>
//         </div>

//         <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {data.map((s) => (
//             <Card key={s.title} className="rounded-3xl overflow-hidden group">
//               <div className="aspect-[4/3] overflow-hidden">
//                 <img src={s.img} alt={s.title} className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform" />
//               </div>
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2 text-lg">
//                   <s.icon className="h-5 w-5" /> {s.title}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="pt-0">
//                 <ul className="space-y-2 text-sm text-neutral-700">
//                   {s.points.map((p) => (
//                     <li key={p} className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />{p}</li>
//                   ))}
//                 </ul>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Why Us (key differentiators)
// function WhyUs() {
//   const items = [
//     {
//       title: "Transparent BOQs",
//       desc: "Crystal‑clear itemization, milestone‑linked payments, and zero hidden costs.",
//     },
//     {
//       title: "Own Execution Teams",
//       desc: "Specialist vendors managed by Amenify PMs for quality + speed.",
//     },
//     {
//       title: "Design with Tech",
//       desc: "3D, VR/AR, and AI‑assisted iterations help you decide faster and smarter.",
//     },
//     {
//       title: "Assured Timelines",
//       desc: "Program management, weekly site reports, and QA sign‑offs at every stage.",
//     },
//   ];

//   return (
//     <section className="py-14 bg-neutral-50">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-4 gap-6">
//           {items.map((it) => (
//             <Card key={it.title} className="rounded-3xl">
//               <CardHeader>
//                 <CardTitle className="text-xl">{it.title}</CardTitle>
//               </CardHeader>
//               <CardContent className="text-neutral-700">{it.desc}</CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Process
// function Process() {
//   const steps = [
//     {
//       title: "Discovery & Brief",
//       text: "A quick call + site visit. We capture your lifestyle, needs, and budget.",
//     },
//     {
//       title: "Concept & Estimate",
//       text: "Moodboards, test‑fits, and a ballpark BOQ so you can plan with confidence.",
//     },
//     {
//       title: "Design & VR Review",
//       text: "Detailed drawings, materials, and a 3D/VR walkthrough to finalize choices.",
//     },
//     {
//       title: "Build & Handover",
//       text: "Tracked execution with QA checks. Clean, ready‑to‑live delivery.",
//     },
//   ];

//   return (
//     <section id="process" className="py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <h2 className="text-3xl md:text-4xl font-bold">How We Work</h2>
//         <div className="mt-10 grid md:grid-cols-4 gap-6">
//           {steps.map((s, i) => (
//             <Card key={s.title} className="rounded-3xl">
//               <CardHeader>
//                 <CardTitle className="text-xl flex items-center gap-2">
//                   <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black text-white text-sm font-bold">{i + 1}</span>
//                   {s.title}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="text-neutral-700">{s.text}</CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Featured Work (lightweight carousel)
// function FeaturedWork() {
//   const works = [
//     {
//       title: "Minimal Marvel — 2 BHK",
//       img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
//     },
//     {
//       title: "Office Pods of Focus",
//       img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop",
//     },
//     {
//       title: "Warm & Calm Interiors",
//       img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
//     },
//   ];

//   return (
//     <section id="work" className="py-20 bg-neutral-50">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="md:flex items-end justify-between">
//           <h2 className="text-3xl md:text-4xl font-bold">Featured Work</h2>
//           <p className="mt-3 md:mt-0 text-neutral-600 max-w-xl">Residential, commercial, and turnkey transformations designed for function and built to last.</p>
//         </div>
//         <div className="mt-10 grid md:grid-cols-3 gap-6">
//           {works.map((w) => (
//             <a key={w.title} href="#contact" className="group rounded-3xl overflow-hidden shadow-sm bg-white">
//               <div className="aspect-[4/3] overflow-hidden">
//                 <img src={w.img} alt={w.title} className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform" />
//               </div>
//               <div className="p-4 flex items-center justify-between">
//                 <div>
//                   <p className="font-semibold">{w.title}</p>
//                   <p className="text-sm text-neutral-600">View case • 3D / VR</p>
//                 </div>
//                 <MoveRight className="h-5 w-5 text-neutral-500 group-hover:translate-x-1 transition-transform" />
//               </div>
//             </a>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Tech (VR/AR/AI)
// function TechXR() {
//   const points = [
//     "Photoreal 3D & VR walkthroughs to align early",
//     "AR previews to test finishes in your real space",
//     "AI‑assisted iterations for faster decision‑making",
//     "Digital twins for snag tracking & quality control",
//   ];
//   return (
//     <section id="tech" className="py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           <div>
//             <h2 className="text-3xl md:text-4xl font-bold">Tech that de‑risks design decisions</h2>
//             <p className="mt-4 text-neutral-700">
//               Experience your space before it’s built. Our immersive stack blends VR/AR with AI so you can lock specs, optimize budgets, and avoid late changes.
//             </p>
//             <ul className="mt-6 space-y-3 text-sm text-neutral-700">
//               {points.map((p) => (
//                 <li key={p} className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />{p}</li>
//               ))}
//             </ul>
//             <div className="mt-6">
//               <Button asChild className="rounded-2xl"><a href="#contact">Book a VR Session</a></Button>
//             </div>
//           </div>
//           <div className="rounded-3xl overflow-hidden shadow-xl">
//             <img
//               src="https://images.unsplash.com/photo-1555066931-bf19f8fd1085?q=80&w=1600&auto=format&fit=crop"
//               alt="Amenify VR / AR design technology"
//               className="h-full w-full object-cover"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Metrics
// function Metrics() {
//   const data = [
//     { k: "200+", d: "Projects Delivered" },
//     { k: "15+", d: "Cities Served" },
//     { k: "30‑90d", d: "Typical Timeline" },
//     { k: "4.9★", d: "Avg. Client Rating" },
//   ];
//   return (
//     <section className="py-14 bg-white border-y border-neutral-200/60">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
//           {data.map((m) => (
//             <div key={m.d} className="p-6 rounded-2xl bg-neutral-50">
//               <div className="text-3xl font-extrabold tracking-tight">{m.k}</div>
//               <div className="mt-1 text-sm text-neutral-600">{m.d}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Testimonials
// function Testimonials() {
//   const ts = [
//     {
//       quote: "Amenify handled our full home renovation end‑to‑end. Clear BOQs, weekly updates, and a spotless handover.",
//       name: "A. Mehta",
//       tag: "DLF Garden City, Gurgaon",
//     },
//     {
//       quote: "The VR review saved us from expensive late changes. The office looks exactly like the walkthrough.",
//       name: "R. Khanna",
//       tag: "Noida — 4,000 sq ft workspace",
//     },
//     {
//       quote: "Quick, professional and on‑budget. Highly recommend their turnkey maintenance team.",
//       name: "T. Sinha",
//       tag: "South Delhi",
//     },
//   ];
//   return (
//     <section className="py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <h2 className="text-3xl md:text-4xl font-bold">Clients say it best</h2>
//         <div className="mt-10 grid md:grid-cols-3 gap-6">
//           {ts.map((t) => (
//             <Card key={t.name} className="rounded-3xl">
//               <CardContent className="p-6">
//                 <p className="text-neutral-800 leading-relaxed">“{t.quote}”</p>
//                 <div className="mt-4 text-sm font-semibold">{t.name}</div>
//                 <div className="text-xs text-neutral-600">{t.tag}</div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // CTA + Contact
// function CTA() {
//   return (
//     <section id="contact" className="py-20 bg-neutral-900 text-white">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           <div>
//             <h2 className="text-3xl md:text-4xl font-bold">Ready to transform your space?</h2>
//             <p className="mt-3 text-neutral-300">Tell us about your project. We’ll share a concept and a ballpark estimate — free.</p>

//             <ul className="mt-6 space-y-2 text-sm text-neutral-200">
//               <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Gurugram • Delhi‑NCR • Pan‑India Select Cities</li>
//               <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91‑XXXXXXXXXX</li>
//               <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@amenify.in</li>
//             </ul>

//             <div className="mt-6 flex gap-3">
//               <a aria-label="Instagram" href="https://www.instagram.com/amenifyindia" target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
//                 <Instagram className="h-5 w-5" />
//               </a>
//               <a aria-label="LinkedIn" href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
//                 <Linkedin className="h-5 w-5" />
//               </a>
//               <a aria-label="Website" href="https://www.amenify.in" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
//                 <Globe className="h-5 w-5" />
//               </a>
//             </div>
//           </div>

//           {/* Simple form — wire up action as needed */}
//           <Card className="rounded-3xl bg-white text-neutral-900">
//             <CardHeader>
//               <CardTitle>Get a Free Design Consult</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
//                 <div className="grid md:grid-cols-2 gap-4">
//                   <div className="grid gap-1">
//                     <label className="text-sm">Full Name</label>
//                     <input className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="Your name" required />
//                   </div>
//                   <div className="grid gap-1">
//                     <label className="text-sm">Phone</label>
//                     <input type="tel" className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="+91" required />
//                   </div>
//                 </div>
//                 <div className="grid gap-1">
//                   <label className="text-sm">Email</label>
//                   <input type="email" className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="you@example.com" />
//                 </div>
//                 <div className="grid gap-1">
//                   <label className="text-sm">Project Location</label>
//                   <input className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="City / Neighborhood" />
//                 </div>
//                 <div className="grid gap-1">
//                   <label className="text-sm">Brief</label>
//                   <textarea className="min-h-[120px] rounded-xl border border-neutral-300 p-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="Tell us about your space, budget range, and timeline"></textarea>
//                 </div>
//                 <Button type="submit" className="rounded-2xl">Submit Request</Button>
//                 <p className="text-xs text-neutral-500">By submitting, you agree to our Terms & Privacy Policy.</p>
//               </form>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // FAQ
// function FAQ() {
//   const faqs = [
//     {
//       q: "How long does a typical 2‑3 BHK project take?",
//       a: "Most homes complete in 30–90 days depending on scope, materials, and approvals.",
//     },
//     {
//       q: "Do you provide itemized BOQs?",
//       a: "Yes. Every line item is transparent and linked to milestones for easy tracking.",
//     },
//     {
//       q: "Can you work with my existing civil/MEP vendors?",
//       a: "We can collaborate or bring our vetted teams — whichever delivers best value and quality.",
//     },
//     {
//       q: "Do you offer post‑handover maintenance?",
//       a: "Yes. AMC options cover periodic checks, repairs, and priority support.",
//     },
//   ];
//   return (
//     <section id="faq" className="py-20">
//       <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
//         <h2 className="text-3xl md:text-4xl font-bold text-center">FAQ</h2>
//         <div className="mt-10 space-y-4">
//           {faqs.map((f, i) => (
//             <details key={i} className="group border border-neutral-200 rounded-2xl px-5 py-4 bg-white">
//               <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
//                 <span className="font-semibold">{f.q}</span>
//                 <span className="text-neutral-500 group-open:rotate-90 transition-transform">›</span>
//               </summary>
//               <p className="mt-3 text-neutral-700">{f.a}</p>
//             </details>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ———————————————————————————————————————————
// // Footer
// function Footer() {
//   return (
//     <footer className="py-10 border-t border-neutral-200 bg-white">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-3 gap-8 items-start">
//           <div>
//             <div className="flex items-center gap-3">
//               <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-bold">A</span>
//               <span className="font-semibold">Amenify India</span>
//             </div>
//             <p className="mt-3 text-sm text-neutral-600 max-w-sm">
//               Premium interior design, turnkey execution, and maintenance services — powered by technology, delivered with craftsmanship.
//             </p>
//           </div>

//           <div>
//             <h3 className="font-semibold">Quick Links</h3>
//             <ul className="mt-3 space-y-2 text-sm text-neutral-700">
//               <li><a href="#services" className="hover:underline">Services</a></li>
//               <li><a href="#work" className="hover:underline">Work</a></li>
//               <li><a href="#tech" className="hover:underline">Tech</a></li>
//               <li><a href="#contact" className="hover:underline">Contact</a></li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="font-semibold">Contact</h3>
//             <ul className="mt-3 space-y-2 text-sm text-neutral-700">
//               <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Gurugram, Haryana (Delhi‑NCR)</li>
//               <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91‑XXXXXXXXXX</li>
//               <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@amenify.in</li>
//             </ul>
//           </div>
//         </div>

//         <div className="mt-8 flex items-center justify-between text-xs text-neutral-500">
//           <p>© {new Date().getFullYear()} Amenify India. All rights reserved.</p>
//           <p>Privacy • Terms</p>
//         </div>
//       </div>
//     </footer>
//   );
// }

// ———————————————————————————————————————————
// SEO — lightweight, update content as needed
function SEO() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Amenify India",
    url: "https://www.amenify.in",
    sameAs: [
      "https://www.instagram.com/amenifyindia"
    ],
    logo: "https://www.amenify.in/logo.png",
    description:
      "Amenify India — Interior design, turnkey execution, and maintenance services across Delhi‑NCR and select cities. 3D/VR/AR & AI‑assisted design.",
  };

  return (
    <>
      <title>Amenify India — Interior Design & Turnkey Execution</title>
      <meta name="description" content="Premium interiors for homes & offices. Transparent BOQs, assured timelines, and VR/AR previews. Book a free consult." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
