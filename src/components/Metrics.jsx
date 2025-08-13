import React from "react";
function Metrics() {
  const data = [
    { k: "$20M+", d: "Capital Raised" },
    { k: "100K+", d: "Clients Since 2017" },
    { k: "80,000+", d: "5-star Reviews" },
    { k: "200+", d: "Projects Delivered" },
    { k: "15+", d: "Cities Served" },
    { k: "30-90d", d: "Typical Timeline" },
    { k: "4.9★", d: "Avg. Client Rating" },
  ];
  return (
    <section className="py-14 bg-white border-y border-neutral-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {data.map((m) => (
            <div key={m.d} className="p-6 rounded-2xl bg-neutral-50">
              <div className="text-3xl font-extrabold tracking-tight">{m.k}</div>
              <div className="mt-1 text-sm text-neutral-600">{m.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Metrics;