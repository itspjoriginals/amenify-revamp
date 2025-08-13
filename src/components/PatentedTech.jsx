import React from "react";

function PatentedTech() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Patented Technology</h2>
        <p className="text-lg text-neutral-700 max-w-2xl mx-auto mb-8">
          Our proprietary platform leverages patented AI, VR, and IoT solutions to deliver unmatched design, execution, and post-completion support. Experience the future of home and office transformation with Amenify's exclusive technology stack.
        </p>
        <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80" alt="Patented Tech" className="mx-auto rounded-2xl shadow-lg max-w-xl" />
      </div>
    </section>
  );
}

export default PatentedTech;
