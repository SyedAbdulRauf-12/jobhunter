"use client";

import {  Briefcase } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';

const useInView = (threshold = 0.2) => {
  const [isIntersecting, setIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          observer.unobserve(entry.target); // Only animate once
        }
      },
      { threshold }
    );

    const currentRef = ref.current; // Copy ref.current to a variable

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return [ref, isIntersecting] as const; // 'as const' fixes the type inference
};
/**
 * ------------------------------------------------------------------
 * COMPONENT: SourcesSection
 * Displays the major job boards we are pulling from.
 * ------------------------------------------------------------------
 */
const SourcesSection = () => {
  const [ref, isVisible] = useInView(1);

  const SOURCES = [
    { name: "LinkedIn", role: "The Networker", icon: "briefcase" },
    { name: "Indeed", role: "The Archive", icon: "search" },
    { name: "Glassdoor", role: "The Informant", icon: "eye" },
    { name: "ZipRecruiter", role: "The Scout", icon: "map" },
    { name: "Google Jobs", role: "The Big Eye", icon: "globe" },
  ];

  return (
    <section className="w-full py-20 border-t border-neutral-900 bg-neutral-950">
      <div className="container mx-auto px-4" ref={ref}>
        <div className="text-center mb-16 space-y-2">
          <h2 className="text-2xl md:text-3xl font-noir text-white">The Usual Suspects</h2>
          <p className="text-neutral-500 font-body">We pull files from the biggest precincts in town.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {SOURCES.map((source, idx) => (
            <div 
              key={idx} 
              className={`group relative bg-neutral-900 border border-neutral-800 hover:border-neutral-600 rounded-xl p-6 flex flex-col items-center justify-center gap-3 transition-all cursor-pointer hover:-translate-y-2
                ${isVisible ? 'animate-in fade-in slide-in-from-left-20 duration-700 opacity-100' : 'opacity-0'}`}
              style={{ animationDelay: `${idx * 150}ms`, animationFillMode: 'both' }}
            >
              <div className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors text-neutral-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="text-center">
                <h3 className="font-bold text-neutral-200 group-hover:text-white">{source.name}</h3>
                <p className="text-xs font-mono text-neutral-600 uppercase tracking-wider mt-1">{source.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default SourcesSection;