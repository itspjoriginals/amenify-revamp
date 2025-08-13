import React from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Check } from "lucide-react";
function TechXR() {
  const points = [
    "Photoreal 3D & VR walkthroughs to align early",
    "AR previews to test finishes in your real space",
    "AI‑assisted iterations for faster decision‑making",
    "Digital twins for snag tracking & quality control",
  ];
  return (
    <section id="tech" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Tech that de‑risks design decisions</h2>
            <p className="mt-4 text-neutral-700">
              Experience your space before it’s built. Our immersive stack blends VR/AR with AI so you can lock specs, optimize budgets, and avoid late changes.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-neutral-700">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />{p}</li>
              ))}
            </ul>
            <div className="mt-6">
              <Button asChild className="rounded-2xl"><a href="#contact">Book a VR Session</a></Button>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1555066931-bf19f8fd1085?q=80&w=1600&auto=format&fit=crop"
              alt="Amenify VR / AR design technology"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechXR;