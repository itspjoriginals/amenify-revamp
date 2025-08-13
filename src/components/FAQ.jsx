import React from "react";
function FAQ() {
  const faqs = [
    {
      q: "What makes Amenify one of the best interior design companies in Delhi NCR?",
      a: (
        <span>
          Amenify is an innovative, tech-based and customer-focused company with the best value. Here is how we compare:<br /><br />
          <strong>Next-Level 3D VR Previews:</strong> See your home before it is built using our patented VR technology.<br />
          <strong>In-House Manufacturing:</strong> We own the furniture factory! This means you receive quality guaranteed and everything is done in one execution.<br />
          <strong>Transparent Pricing + EMI Option:</strong> We offer best-price promise and multiple easy payment plans.<br />
          <strong>10-Year Warranty:</strong> Long-term solutions you can trust for a decade.<br />
          <strong>High-End Brands & Smart Home Tech:</strong> Top quality finishes that incorporate home automation smoothly into the design.<br />
          <strong>On-Time Delivery & Ongoing Support:</strong> We always deliver as promised and we support you after the project is finished.<br />
          <strong>100K+ Satisfied Clients:</strong> Over 75,000 five-star reviews and $20M in funding is a pretty strong case.<br /><br />
          Amenify helps combine innovation, craftsmanship, and service - so that we can help you get one step closer to building your dream home - without the hassle.
        </span>
      ),
    },
    {
      q: "Do I need an interior designer near me, or can I work with Amenify online?",
      a: "Amenify provides an on-site consultation and online interior design services if you prefer to work with a local interior designer or have an interior designer collaborate with you remotely. With our online tools, we can communicate in real-time so our clients receive high-quality interior design services regardless of their geographic location.",
    },
    {
      q: "What types of projects do Amenify handle—residential, commercial, or both?",
      a: "Amenify specialize in complete end-to-end interior service for both residential and commercial. Amenify caters to both homeowners and commercial clients. Our team of top interior designers tailors each project to reflect the unique style, function, and branding needs of every client, whether it’s a cozy apartment or a modern office space.",
    },
    {
      q: "How does Amenify ensure the best interior design for home projects?",
      a: "We start with a detailed consultation to understand your taste, lifestyle, and budget. Our expert designers then combine global trends with practical solutions to create beautiful, comfortable, and functional spaces, just right for your daily life.",
    },
    {
      q: "Looking for the best interior designer near you for a quick home renovation?",
      a: "Yes! Amenify has top-notch interior designers and project managers together to turn your house or apartments best spots to do a quick room revamps, or a full home renovations! Whether you want a mini kitchen remodel or a family room redo, our best designers will make sure it is fast to get started, a customized design, and totally stress-free when it comes time to install!",
    },
    {
      q: "Can I get help with modern or traditional interior design ideas?",
      a: "Absolutely! Whether you prefer a modern look or traditional Indian style, Amenify’s expert designers guide you with personalized ideas that match your taste and home vibe.",
    },
    {
      q: "Is Amenify suitable for large-scale commercial interior design?",
      a: "Yes, Amenify specialize in commercial interiors for offices, shops, salons, and cafes. Our expert team designs smart, stylish spaces that boost functionality and reflect your brand, perfect for growing Indian businesses.",
    },
    {
      q: "How much does a typical Interior Designer cost?",
      a: "The cost of hiring an interior designer in India can vary widely based on factors like project size, scope, and desired materials. Basic interior design services may start around INR 40–60 per square foot, while more premium or customized house interior design solutions can go upwards of INR 100 per square foot. At Amenify, we provide tailored quotes to ensure you receive the best interior design experience for your style, timeline, and budget.",
    },
  ];
  return (
    <section id="faq" className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center">FAQ</h2>
        <div className="mt-10 space-y-4">
          {faqs.map((f, i) => (
            <details key={i} className="group border border-neutral-200 rounded-2xl px-5 py-4 bg-white">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <span className="font-semibold">{f.q}</span>
                <span className="text-neutral-500 group-open:rotate-90 transition-transform">›</span>
              </summary>
              <p className="mt-3 text-neutral-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;