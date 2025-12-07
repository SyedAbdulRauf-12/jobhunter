"use client";

import { FileText, ShieldCheck } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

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
 * COMPONENT: FeaturesSection
 * Highlights the key value propositions (Kanban board, Auto-fill).
 * ------------------------------------------------------------------
 */
const FeaturesSection = () => {
  const [ref, isVisible] = useInView(0.3); // Triggers when 30% of the section is visible

  return (
    <section className="w-full py-24 border-t border-neutral-900 bg-neutral-950 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Text Content - Slides in from LEFT */}
          <div className={`space-y-6 ${isVisible ? 'animate-in fade-in slide-in-from-left-12 duration-1000 opacity-100' : 'opacity-0'}`}>
            <div className="inline-block px-3 py-1 bg-yellow-900/20 border border-yellow-900/30 text-yellow-500 text-xs font-mono rounded-sm">
              EVIDENCE BOARD
            </div>
            <h2 className="text-3xl md:text-5xl font-noir text-white leading-tight">
              Track every lead. <br/>
              Never lose the trail.
            </h2>
            <p className="text-neutral-400 text-lg leading-relaxed font-body">
              We&apos;ve replaced the messy spreadsheets with a Kanban-style evidence board. Move jobs from &quot;Suspects&quot; to &quot;Interviews&quot; to &quot;Case Closed&quot; with a single drag.
            </p>
            
            <ul className="space-y-4 pt-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 p-1 rounded bg-neutral-800 text-white"><FileText size={16}/></div>
                <div>
                  <h4 className="font-bold text-white">Auto-Fill Reports</h4>
                  <p className="text-sm text-neutral-500">We parse your resume to fill out applications automatically.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 p-1 rounded bg-neutral-800 text-white"><ShieldCheck size={16}/></div>
                <div>
                  <h4 className="font-bold text-white">Vetted Intel</h4>
                  <p className="text-sm text-neutral-500">We filter out scams and ghost jobs before they reach your desk.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Visual Element (Mock UI) - Slides in from RIGHT */}
          <div className={`relative ${isVisible ? 'animate-in fade-in slide-in-from-right-12 duration-1000 opacity-100' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
            {/* Decorative glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-neutral-700 to-neutral-900 rounded-lg blur opacity-20"></div>
            
            <div className="relative bg-neutral-900 border border-neutral-800 rounded-lg p-6 shadow-2xl">
              {/* Mock Kanban Card */}
              <div className="flex justify-between items-center mb-6 border-b border-neutral-800 pb-4">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/50"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500/50"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-xs font-mono text-neutral-500">CONFIDENTIAL</div>
              </div>

              <div className="space-y-3">
                {/* Card 1 */}
                <div className="bg-neutral-950 p-4 rounded border border-neutral-800 flex justify-between items-start">
                  <div>
                    <div className="text-sm font-bold text-white">Senior Detective (Dev)</div>
                    <div className="text-xs text-neutral-500">Gotham Tech Solutions</div>
                  </div>
                  <span className="text-[10px] bg-yellow-900/30 text-yellow-500 px-2 py-1 rounded border border-yellow-900/50">INTERVIEW</span>
                </div>

                {/* Card 2 */}
                <div className="bg-neutral-950 p-4 rounded border border-neutral-800 flex justify-between items-start opacity-60">
                  <div>
                    <div className="text-sm font-bold text-white">Forensic Analyst</div>
                    <div className="text-xs text-neutral-500">Wayne Enterprises</div>
                  </div>
                  <span className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-1 rounded">APPLIED</span>
                </div>
                
                {/* Card 3 */}
                <div className="bg-neutral-950 p-4 rounded border border-neutral-800 flex justify-between items-start opacity-40">
                  <div>
                    <div className="text-sm font-bold text-white">Patrol Officer</div>
                    <div className="text-xs text-neutral-500">Meta PD</div>
                  </div>
                  <span className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-1 rounded">WISHLIST</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


export default FeaturesSection;