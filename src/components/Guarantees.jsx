import React from "react";
import { ShieldCheck, BadgeDollarSign, Clock, Award, Star, ThumbsUp, Home, Zap, Users, Smile, RefreshCw, CheckCircle, Headphones, TrendingUp } from "lucide-react";

const guarantees = [
  { icon: ShieldCheck, label: "Quality Guarantee" },
  { icon: Award, label: "10 Years Warranty" },
  { icon: Star, label: "Premium Quality Brands" },
  { icon: Headphones, label: "24x7 Customer Support" },
  { icon: BadgeDollarSign, label: "Best Price Guarantee" },
  { icon: RefreshCw, label: "Moneyback Guarantee" },
  { icon: Clock, label: "On Time Delivery" },
  { icon: TrendingUp, label: "Best Price Assurance" },
  { icon: ThumbsUp, label: "Best Designs in the Industry" },
  { icon: Zap, label: "Home Automation Tech" },
  { icon: Smile, label: "Post Completion Support" },
  { icon: Users, label: "Easy EMI Options" },
];

function Guarantees() {
  return (
    <section className="py-16 bg-white border-y border-neutral-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Our Guarantees & Assurances</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {guarantees.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center p-6 rounded-2xl bg-neutral-50 shadow-sm">
              <Icon className="h-8 w-8 text-blue-600 mb-3" />
              <span className="font-semibold text-center text-neutral-800">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Guarantees;
