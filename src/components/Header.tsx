import React from 'react';
import { Moon, Sun, Focus, LayoutGrid, Download, Upload } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  focusMode: boolean;
  onToggleDarkMode: () => void;
  onToggleFocusMode: () => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  focusMode,
  onToggleDarkMode,
  onToggleFocusMode,
  onExport,
  onImport
}) => {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          NopePad
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm md:text-base">
          The simplest way to track what you're not going to do today
        </p>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleFocusMode}
          className={`p-2 rounded-lg transition-colors ${
            focusMode 
              ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' 
              : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
          title={focusMode ? 'Exit Focus Mode' : 'Enter Focus Mode'}
        >
          {focusMode ? <LayoutGrid size={20} /> : <Focus size={20} />}
        </button>
        
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors"
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <button
          onClick={onExport}
          className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors"
          title="Export Data"
        >
          <Download size={20} />
        </button>
        
        <label className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 transition-colors cursor-pointer" title="Import Data">
          <Upload size={20} />
          <input
            type="file"
            accept=".json,.txt"
            onChange={onImport}
            className="hidden"
          />
        </label>
      </div>
    </header>
  );
};