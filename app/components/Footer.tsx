"use client";
import { ScrollUp } from "./sub/ScrollUp";

export default function Footer() {

    
  return (
    <footer className="px-6 md:px-12 py-12 border-t border-white/5">
      <ScrollUp delay={0.1} distance={20}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-2xl font-bold tracking-tight mb-4 md:mb-0">
            UNISONO
          </div>
          <div className="text-sm text-gray-500 text-center">
            © 2024 Unisono. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-gray-500 hover:text-white transition">LinkedIn</a>
            <a href="#" className="text-sm text-gray-500 hover:text-white transition">Instagram</a>
            <a href="#" className="text-sm text-gray-500 hover:text-white transition">Behance</a>
          </div>
        </div>
      </ScrollUp>
    </footer>
  );
}