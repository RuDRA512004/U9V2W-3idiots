import React from 'react';
import { LogoutIcon } from './icons/LogoutIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { User } from '../types';

type View = 'journal' | 'insights';

interface HeaderProps {
  user: User;
  onLogout: () => void;
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, currentView, setView }) => {
  const NavButton: React.FC<{ view: View, children: React.ReactNode }> = ({ view, children }) => (
    <button
      onClick={() => setView(view)}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
        currentView === view
          ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300'
          : 'text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700'
      }`}
    >
      {children}
    </button>
  );

  return (
    <header className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-lg sticky top-0 z-10 shadow-sm">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:p-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <SparklesIcon className="w-8 h-8 text-indigo-500" />
            <span className="ml-3 text-2xl font-bold tracking-tighter text-slate-800 dark:text-slate-200">
              InnerEcho
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-2 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg">
            <NavButton view="journal">Journal</NavButton>
            <NavButton view="insights">Insights</NavButton>
          </nav>

          <div className="flex items-center">
            <span className="hidden sm:inline text-sm text-slate-600 dark:text-slate-400 mr-4">
              Welcome, {user.username}!
            </span>
            <button
              onClick={onLogout}
              className="flex items-center px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-700 rounded-md transition-colors"
              title="Logout"
            >
              <LogoutIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Mobile navigation */}
        <nav className="md:hidden flex items-center justify-center space-x-2 bg-slate-100 dark:bg-slate-900 p-2 rounded-lg mb-2">
            <NavButton view="journal">Journal</NavButton>
            <NavButton view="insights">Insights</NavButton>
        </nav>
      </div>
    </header>
  );
};

export default Header;