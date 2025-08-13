import React from "react";
import { Card, CardContent } from "./ui/card";
function Testimonials() {
  const ts = [
    {
      quote: "Amenify handled our full home renovation end‑to‑end. Clear BOQs, weekly updates, and a spotless handover.",
      name: "A. Mehta",
      tag: "DLF Garden City, Gurgaon",
    },
    {
      quote: "The VR review saved us from expensive late changes. The office looks exactly like the walkthrough.",
      name: "R. Khanna",
      tag: "Noida — 4,000 sq ft workspace",
    },
    {
      quote: "Quick, professional and on‑budget. Highly recommend their turnkey maintenance team.",
      name: "T. Sinha",
      tag: "South Delhi",
    },
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold">Clients say it best</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {ts.map((t) => (
            <Card key={t.name} className="rounded-3xl">
              <CardContent className="p-6">
                <p className="text-neutral-800 leading-relaxed">“{t.quote}”</p>
                <div className="mt-4 text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-neutral-600">{t.tag}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;