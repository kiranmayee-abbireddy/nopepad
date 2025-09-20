import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Calendar } from 'lucide-react';
import { NopeEntry, DailyEntries } from '../types';
import { NopeCard } from './NopeCard';
import { formatDisplayDate } from '../utils/dateUtils';

interface PastEntriesProps {
  entries: DailyEntries;
  onRemoveEntry: (date: string, id: string) => void;
  onToggleComplete: (date: string, id: string) => void;
}

export const PastEntries: React.FC<PastEntriesProps> = ({ 
  entries, 
  onRemoveEntry, 
  onToggleComplete 
}) => {
  const [expandedDates, setExpandedDates] = useState<Set<string>>(new Set());

  const toggleDate = (date: string) => {
    const newExpanded = new Set(expandedDates);
    if (newExpanded.has(date)) {
      newExpanded.delete(date);
    } else {
      newExpanded.add(date);
    }
    setExpandedDates(newExpanded);
  };

  const sortedDates = Object.keys(entries)
    .filter(date => entries[date].length > 0)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  if (sortedDates.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 dark:text-gray-400">
        <Calendar size={48} className="mx-auto mb-4 opacity-50" />
        <p>No past entries yet. Start by adding your first "nope" above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
        <Calendar size={20} />
        Past No's
      </h2>
      
      {sortedDates.map(date => {
        const dayEntries = entries[date];
        const isExpanded = expandedDates.has(date);
        const completedCount = dayEntries.filter(entry => entry.completed).length;
        
        return (
          <div key={date} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <button
              onClick={() => toggleDate(date)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                <div className="text-left">
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {formatDisplayDate(date)}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {dayEntries.length} {dayEntries.length === 1 ? 'nope' : 'nopes'}
                    {completedCount > 0 && (
                      <span className="ml-2 text-green-600 dark:text-green-400">
                        • {completedCount} completed
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </button>
            
            {isExpanded && (
              <div className="px-6 pb-6 space-y-3">
                {dayEntries.map(entry => (
                  <NopeCard
                    key={entry.id}
                    entry={entry}
                    onRemove={(id) => onRemoveEntry(date, id)}
                    onToggleComplete={(id) => onToggleComplete(date, id)}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};