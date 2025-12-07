"use client";

import React, { useState } from 'react';
import {  Eye, Menu, X } from 'lucide-react';

/**
 * ------------------------------------------------------------------
 * COMPONENT: Header
 * Handles navigation and mobile menu state.
 * ------------------------------------------------------------------
 */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <span className="font-noir text-2xl tracking-tighter text-white flex items-center">
            J<Eye className="w-5 h-5 mx-0.5 text-white group-hover:text-yellow-500 transition-colors -translate-y-1 translate-x-0.3" />B HUNTER
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors hover:underline underline-offset-4">
            The Board
          </a>
          <a href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors hover:underline underline-offset-4">
            Investigations
          </a>
          <button className="text-sm font-bold bg-white text-black px-4 py-2 rounded-sm hover:bg-neutral-200 transition-colors">
            LOG IN
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-neutral-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-950 p-4 flex flex-col gap-4">
          <a href="#" className="text-sm font-medium text-neutral-300">The Board</a>
          <a href="#" className="text-sm font-medium text-neutral-300">Investigations</a>
          <button className="text-sm font-bold bg-white text-black px-4 py-2 rounded-sm w-full">
            LOG IN
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;