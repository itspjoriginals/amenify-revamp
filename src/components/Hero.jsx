import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Sparkles, PlayCircle, ShieldCheck, Timer, Handshake, Stars } from 'lucide-react';
function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-fuchsia-200 blur-3xl opacity-40" />
        <div className="absolute -bottom-40 left-[-10%] h-[36rem] w-[36rem] rounded-full bg-emerald-200 blur-3xl opacity-40" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Interior Design & Turnkey Execution —
              <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600">
                Delivered On‑Time, On‑Budget.
              </span>
            </motion.h1>
            <p className="mt-5 text-neutral-700 text-lg leading-relaxed">
              From concept to handover, Amenify India blends <strong>design, engineering, and tech</strong>
              (3D/VR/AR & AI) to create homes and offices that elevate everyday life across Delhi‑NCR and beyond.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild className="rounded-2xl">
                <a href="#contact"><Sparkles className="mr-2 h-4 w-4" /> Get a Free Design Consult</a>
              </Button>
              <Button asChild variant="outline" className="rounded-2xl">
                <a href="#work"><PlayCircle className="mr-2 h-4 w-4" /> Explore Our Work</a>
              </Button>
            </div>

            <ul className="mt-6 flex flex-wrap gap-6 text-sm text-neutral-600">
              {[
                { icon: ShieldCheck, text: "Transparent BOQs & Milestones" },
                { icon: Timer, text: "Speed + Quality Execution" },
                { icon: Handshake, text: "Single Point of Contact" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2"><Icon className="h-4 w-4" />{text}</li>
              ))}
            </ul>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl bg-neutral-200 overflow-hidden shadow-xl">
              {/* Replace src with a real project image */}
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop"
                alt="Amenify India — modern living room interior"
                className="h-full w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -left-6"
            >
              <Card className="rounded-2xl shadow-lg">
                <CardContent className="p-4 flex items-center gap-3">
                  <Stars className="h-5 w-5" />
                  <div>
                    <p className="text-sm font-semibold">200+ Homes Delivered</p>
                    <p className="text-xs text-neutral-600">Across Delhi‑NCR & key cities</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;