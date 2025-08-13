import React from "react";

function TrustBar() {
  const items = ["DLF", "M3M", "Emaar", "ATS", "Sobha", "Vatika"];
  return (
    <section className="py-8 border-t border-b border-neutral-200/60 bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-neutral-600">
          Trusted by Residents & Businesses in Premium Communities
        </p>
        <div className="mt-4 grid grid-cols-3 md:grid-cols-6 items-center gap-6 opacity-70">
          {items.map((it) => (
            <div key={it} className="text-center text-sm font-semibold">
              {it}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustBar;
