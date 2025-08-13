import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
function Process() {
  const steps = [
    {
      title: "Discovery & Brief",
      text: "A quick call + site visit. We capture your lifestyle, needs, and budget.",
    },
    {
      title: "Concept & Estimate",
      text: "Moodboards, test‑fits, and a ballpark BOQ so you can plan with confidence.",
    },
    {
      title: "Design & VR Review",
      text: "Detailed drawings, materials, and a 3D/VR walkthrough to finalize choices.",
    },
    {
      title: "Build & Handover",
      text: "Tracked execution with QA checks. Clean, ready‑to‑live delivery.",
    },
  ];

  return (
    <section id="process" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold">How We Work</h2>
        <div className="mt-10 grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Card key={s.title} className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black text-white text-sm font-bold">{i + 1}</span>
                  {s.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700">{s.text}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;