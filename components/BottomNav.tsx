import React from 'react';
import type { Page } from '../types';
import CalendarIcon from './icons/CalendarIcon';
import StethoscopeIcon from './icons/StethoscopeIcon';
import HeartbeatIcon from './icons/HeartbeatIcon';
import BagIcon from './icons/BagIcon';
import NoteIcon from './icons/NoteIcon';

interface BottomNavProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const navItems: { page: Page; icon: React.FC<any> }[] = [
  { page: 'Scheduler', icon: CalendarIcon },
  { page: 'First Aid', icon: StethoscopeIcon },
  { page: 'Kick Counter', icon: HeartbeatIcon },
  { page: 'Checklist', icon: BagIcon },
  { page: 'Notes', icon: NoteIcon },
];

const BottomNav: React.FC<BottomNavProps> = ({ activePage, setActivePage }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 z-10">
      <div className="max-w-4xl mx-auto flex justify-around items-center h-16">
        {navItems.map(({ page, icon: Icon }) => (
          <button
            key={page}
            onClick={() => setActivePage(page)}
            className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
              activePage === page ? 'text-teal-400' : 'text-gray-400 hover:text-teal-300'
            }`}
            aria-current={activePage === page ? 'page' : undefined}
          >
            <Icon className="h-6 w-6 mb-1" />
            <span className="text-xs font-medium">{page}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;