
import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';

export const Header = ({ setMobileMenuOpen }) => (
  <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-slate-900/50 backdrop-blur-md border-b border-slate-700 z-10 sticky top-0">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 -ml-2 text-slate-400 hover:text-white rounded-md" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="h-6 w-6" />
        </button>
        <div className="hidden md:flex items-center gap-4 w-96">
            <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Search..." className="w-full h-10 pl-10 pr-4 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-transparent transition-all" />
            </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-900"></span>
          </button>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 hidden sm:block"></div>
      </div>
  </header>
);