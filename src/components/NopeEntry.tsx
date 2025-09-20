import React, { useState } from 'react';
import { Plus, Zap } from 'lucide-react';

interface NopeEntryProps {
  onAddNope: (text: string, emoji?: string, intensity?: 'low' | 'medium' | 'high') => void;
}

export const NopeEntry: React.FC<NopeEntryProps> = ({ onAddNope }) => {
  const [text, setText] = useState('');
  const [emoji, setEmoji] = useState('');
  const [intensity, setIntensity] = useState<'low' | 'medium' | 'high'>('low');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAddNope(text.trim(), emoji || undefined, intensity);
      setText('');
      setEmoji('');
      setIntensity('low');
    }
  };

  const intensityColors = {
    low: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20',
    medium: 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20',
    high: 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20'
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border transition-all ${intensityColors[intensity]}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            What will you say NO to today?
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              placeholder="📱"
              className="w-16 px-3 py-3 text-center bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g., checking social media before noon"
              className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-gray-400" />
            <select
              value={intensity}
              onChange={(e) => setIntensity(e.target.value as 'low' | 'medium' | 'high')}
              className="text-sm bg-transparent border-none focus:ring-0 text-gray-600 dark:text-gray-400"
            >
              <option value="low">Gentle boundary</option>
              <option value="medium">Important limit</option>
              <option value="high">Critical resistance</option>
            </select>
          </div>
          
          <button
            type="submit"
            disabled={!text.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus size={16} />
            Add Nope
          </button>
        </div>
      </form>
    </div>
  );
};