import React from "react";
import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";
function Testimonials() {
  const ts = [
    {
      quote: "Amenify handled our full home renovation end‑to‑end. Clear BOQs, weekly updates, and a spotless handover.",
      name: "A. Mehta",
      tag: "DLF Garden City, Gurgaon",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5
    },
    {
      quote: "The VR review saved us from expensive late changes. The office looks exactly like the walkthrough.",
      name: "R. Khanna",
      tag: "Noida — 4,000 sq ft workspace",
      img: "https://randomuser.me/api/portraits/men/65.jpg",
      rating: 5
    },
    {
      quote: "Quick, professional and on‑budget. Highly recommend their turnkey maintenance team.",
      name: "T. Sinha",
      tag: "South Delhi",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5
    },
    {
      quote: "Amenify’s EMI options made my dream home possible. The team was always available and the quality is top-notch!",
      name: "S. Gupta",
      tag: "Gurgaon",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5
    },
    {
      quote: "Loved the 3D VR preview! I could see my space before work started. Highly recommended for busy professionals.",
      name: "V. Rao",
      tag: "Noida",
      img: "https://randomuser.me/api/portraits/men/33.jpg",
      rating: 5
    },
    {
      quote: "The best in the business for commercial interiors. Our new office is both beautiful and functional.",
      name: "M. Jain",
      tag: "Delhi",
      img: "https://randomuser.me/api/portraits/men/36.jpg",
      rating: 5
    },
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Clients say it best</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {ts.map((t) => (
            <Card key={t.name} className="rounded-3xl flex flex-col items-center p-6">
              <img src={t.img} alt={t.name} className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-white shadow" />
              <div className="flex mb-2">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-neutral-800 leading-relaxed text-center flex-1">“{t.quote}”</p>
              <div className="mt-4 text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-neutral-600">{t.tag}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;