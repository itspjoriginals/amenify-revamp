import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

function WhyUs() {
  const items = [
    {
      title: "Transparent BOQs",
      desc: "Crystal‑clear itemization, milestone‑linked payments, and zero hidden costs.",
    },
    {
      title: "Own Execution Teams",
      desc: "Specialist vendors managed by Amenify PMs for quality + speed.",
    },
    {
      title: "Design with Tech",
      desc: "3D, VR/AR, and AI‑assisted iterations help you decide faster and smarter.",
    },
    {
      title: "Assured Timelines",
      desc: "Program management, weekly site reports, and QA sign‑offs at every stage.",
    },
  ];

  return (
    <section className="py-14 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Why Choose Amenify?</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {items.map((it) => (
            <Card key={it.title} className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl">{it.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700">{it.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyUs;