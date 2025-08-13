import React from 'react';
import { Card } from './ui/card';
import { MoveRight } from 'lucide-react';

function FeaturedWork() {
  const works = [
    {
      title: "Minimal Marvel — 2 BHK",
      img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
    },
    {
      title: "Office Pods of Focus",
      img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop",
    },
    {
      title: "Warm & Calm Interiors",
      img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  return (
    <section id="work" className="py-20 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="md:flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl font-bold">Featured Work</h2>
          <p className="mt-3 md:mt-0 text-neutral-600 max-w-xl">Residential, commercial, and turnkey transformations designed for function and built to last.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {works.map((w) => (
            <a key={w.title} href="#contact" className="group rounded-3xl overflow-hidden shadow-sm bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={w.img} alt={w.title} className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform" />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{w.title}</p>
                  <p className="text-sm text-neutral-600">View case • 3D / VR</p>
                </div>
                <MoveRight className="h-5 w-5 text-neutral-500 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedWork;