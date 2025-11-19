import React from 'react';
import { Settings } from 'lucide-react';

const Layout = ({ children, onOpenSettings, currentLevel }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 sm:py-12 px-4">
            <header className="w-full max-w-md flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Word of the Day</h1>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                        Level: <span className="text-indigo-600">{currentLevel}</span>
                    </p>
                </div>
                <button
                    onClick={onOpenSettings}
                    className="p-3 bg-white text-gray-600 rounded-xl shadow-sm border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200"
                    aria-label="Settings"
                >
                    <Settings size={20} />
                </button>
            </header>

            <main className="w-full max-w-md">
                {children}
            </main>

            <footer className="mt-12 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} Word of the Day
            </footer>
        </div>
    );
};

export default Layout;
