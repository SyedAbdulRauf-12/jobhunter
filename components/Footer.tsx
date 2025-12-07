"use client";

import { Eye } from 'lucide-react';

/**
 * ------------------------------------------------------------------
 * COMPONENT: Footer
 * Simple footer with copyright and links.
 * ------------------------------------------------------------------
 */
const Footer = () => {
  return (
    <footer className="w-full border-t border-neutral-900 bg-neutral-950 py-8 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-neutral-600 font-mono">
          © 2025 J<Eye className="w-3 h-3 inline mx-[1px] text-neutral-600" />B HUNTER. Case #8921-B.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-neutral-500 hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;