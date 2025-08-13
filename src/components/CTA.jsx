import React from 'react';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { MapPin, Phone, Mail, Instagram, Linkedin, Globe } from 'lucide-react';
function CTA() {
  return (
    <section id="contact" className="py-20 bg-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Ready to transform your space?</h2>
            <p className="mt-3 text-neutral-300">Tell us about your project. We’ll share a concept and a ballpark estimate — free.</p>

            <ul className="mt-6 space-y-2 text-sm text-neutral-200">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Gurugram • Delhi‑NCR • Pan‑India Select Cities</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91‑XXXXXXXXXX</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@amenify.in</li>
            </ul>

            <div className="mt-6 flex gap-3">
              <a aria-label="Instagram" href="https://www.instagram.com/amenifyindia" target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                <Instagram className="h-5 w-5" />
              </a>
              <a aria-label="LinkedIn" href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                <Linkedin className="h-5 w-5" />
              </a>
              <a aria-label="Website" href="https://www.amenify.in" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Simple form — wire up action as needed */}
          <Card className="rounded-3xl bg-white text-neutral-900">
            <CardHeader>
              <CardTitle>Get a Free Design Consult</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="grid gap-1">
                    <label className="text-sm">Full Name</label>
                    <input className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="Your name" required />
                  </div>
                  <div className="grid gap-1">
                    <label className="text-sm">Phone</label>
                    <input type="tel" className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="+91" required />
                  </div>
                </div>
                <div className="grid gap-1">
                  <label className="text-sm">Email</label>
                  <input type="email" className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="you@example.com" />
                </div>
                <div className="grid gap-1">
                  <label className="text-sm">Project Location</label>
                  <input className="h-11 rounded-xl border border-neutral-300 px-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="City / Neighborhood" />
                </div>
                <div className="grid gap-1">
                  <label className="text-sm">Brief</label>
                  <textarea className="min-h-[120px] rounded-xl border border-neutral-300 p-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" placeholder="Tell us about your space, budget range, and timeline"></textarea>
                </div>
                <Button type="submit" className="rounded-2xl">Submit Request</Button>
                <p className="text-xs text-neutral-500">By submitting, you agree to our Terms & Privacy Policy.</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default CTA;