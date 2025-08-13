import React from "react";
import { Home, Building2, Wrench, Users, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

function Services() {
  const data = [
    {
      icon: Home,
      title: "Residential Interiors",
      points: ["End‑to‑end design", "Modular kitchen & wardrobes", "Civil, electrical, plumbing"],
      img: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1600&auto=format&fit=crop",
    },
    {
      icon: Building2,
      title: "Office & Retail",
      points: ["Space planning & MEP", "Brand‑led environments", "Acoustics & lighting"],
      img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
    },
    {
      icon: Wrench,
      title: "Turnkey Maintenance",
      points: ["Repairs & renovation", "Annual maintenance", "Quality assurance"],
      img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop",
    },
    {
      icon: Users,
      title: "Lifestyle Services",
      points: ["Cleaning & deep‑clean", "Move‑in readiness", "Smart home setup"],
      img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop",
    },
  ];

return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="md:flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl font-bold">Services</h2>
          <p className="mt-3 md:mt-0 text-neutral-600 max-w-xl">Design studio + execution powerhouse. One contract, one team, one on‑time handover.</p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map((s) => (
            <Card key={s.title} className="rounded-3xl overflow-hidden group">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={s.title} className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <s.icon className="h-5 w-5" /> {s.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-neutral-700">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2"><Check className="h-4 w-4 mt-0.5" />{p}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
