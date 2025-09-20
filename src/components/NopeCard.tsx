import React from 'react';
import { Check, Trash2, RotateCcw } from 'lucide-react';
import { NopeEntry } from '../types';

interface NopeCardProps {
  entry: NopeEntry;
  onRemove: (id: string) => void;
  onToggleComplete?: (id: string) => void;
  showDate?: boolean;
}

export const NopeCard: React.FC<NopeCardProps> = ({ 
  entry, 
  onRemove, 
  onToggleComplete,
  showDate = false 
}) => {
  const intensityStyles = {
    low: 'border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-900/10',
    medium: 'border-yellow-200 bg-yellow-50/50 dark:border-yellow-800 dark:bg-yellow-900/10',
    high: 'border-red-200 bg-red-50/50 dark:border-red-800 dark:bg-red-900/10'
  };

  const completedStyles = entry.completed 
    ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-700' 
    : intensityStyles[entry.intensity || 'low'];

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`group border rounded-lg p-4 transition-all hover:shadow-md ${completedStyles}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          {entry.emoji && (
            <span className="text-xl">{entry.emoji}</span>
          )}
          <div className="flex-1">
            <p className={`text-gray-900 dark:text-white transition-all ${
              entry.completed 
                ? 'line-through decoration-2 decoration-green-500 dark:decoration-green-400 opacity-75' 
                : ''
            }`}>
              {entry.text}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {showDate ? new Date(entry.timestamp).toLocaleDateString() : formatTime(entry.timestamp)}
                {entry.tag && <span className="ml-2 text-blue-600 dark:text-blue-400">#{entry.tag}</span>}
              </p>
              {entry.completed && (
                <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                  ✓ Noped successfully
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {onToggleComplete && (
            <button
              onClick={() => onToggleComplete(entry.id)}
              className={`p-2 rounded-lg transition-colors ${
                entry.completed
                  ? 'text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20'
                  : 'text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20'
              }`}
              title={entry.completed ? "Mark as not completed" : "Mark as successfully noped"}
            >
              {entry.completed ? <RotateCcw size={16} /> : <Check size={16} />}
            </button>
          )}
          
          <button
            onClick={() => onRemove(entry.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            title="Remove"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};