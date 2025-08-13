import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, MapPin, Phone, Mail, Stars, Sparkles, PlayCircle, Building2, Home, Wrench, Users, MoveRight, ShieldCheck, Timer, Handshake, LineChart, Instagram, Linkedin, Globe } from "lucide-react";
import {Button} from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import FeaturedWork from "./components/FeaturedWork";
import TechXR from "./components/TechXR";
import Metrics from "./components/Metrics";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import PatentedTech from "./components/PatentedTech";
import Guarantees from "./components/Guarantees";
import Team from "./components/Team";



export default function AmenifyLanding() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50 text-neutral-900">
      <Header />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Process />
      <FeaturedWork />
      <TechXR />
      <Metrics />
      <Testimonials />
      <CTA />
      <FAQ />
      <Footer />
      <SEO />
    </main>
  );
}

function SEO() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Amenify India",
    url: "https://www.amenify.in",
    sameAs: [
      "https://www.instagram.com/amenifyindia"
    ],
    logo: "https://www.amenify.in/logo.png",
    description:
      "Amenify India — Interior design, turnkey execution, and maintenance services across Delhi‑NCR and select cities. 3D/VR/AR & AI‑assisted design.",
  };

  return (
    <>
      <title>Amenify India — Interior Design & Turnkey Execution</title>
      <meta name="description" content="Premium interiors for homes & offices. Transparent BOQs, assured timelines, and VR/AR previews. Book a free consult." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
