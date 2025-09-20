import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { NopeEntry } from './components/NopeEntry';
import { NopeCard } from './components/NopeCard';
import { PastEntries } from './components/PastEntries';
import { Reflections } from './components/Reflections';
import { useLocalStorage } from './hooks/useLocalStorage';
import { formatDate } from './utils/dateUtils';
import { NopeEntry as INopeEntry, DailyEntries, AppSettings } from './types';

function App() {
  const [entries, setEntries] = useLocalStorage<DailyEntries>('nopepad-entries', {});
  const [settings, setSettings] = useLocalStorage<AppSettings>('nopepad-settings', {
    darkMode: false,
    focusMode: false
  });

  const today = formatDate(new Date());
  const todayEntries = entries[today] || [];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
  }, [settings.darkMode]);

  const addNope = (text: string, emoji?: string, intensity?: 'low' | 'medium' | 'high') => {
    const newEntry: INopeEntry = {
      id: Date.now().toString(),
      text,
      emoji,
      intensity: intensity || 'low',
      date: today,
      timestamp: Date.now(),
      completed: false
    };

    setEntries(prev => ({
      ...prev,
      [today]: [...(prev[today] || []), newEntry]
    }));
  };

  const toggleComplete = (id: string) => {
    setEntries(prev => ({
      ...prev,
      [today]: prev[today]?.map(entry => 
        entry.id === id ? { ...entry, completed: !entry.completed } : entry
      ) || []
    }));
  };

  const togglePastComplete = (date: string, id: string) => {
    setEntries(prev => ({
      ...prev,
      [date]: prev[date]?.map(entry => 
        entry.id === id ? { ...entry, completed: !entry.completed } : entry
      ) || []
    }));
  };

  const removeNope = (id: string) => {
    setEntries(prev => ({
      ...prev,
      [today]: prev[today]?.filter(entry => entry.id !== id) || []
    }));
  };

  const removePastEntry = (date: string, id: string) => {
    setEntries(prev => ({
      ...prev,
      [date]: prev[date]?.filter(entry => entry.id !== id) || []
    }));
  };

  const toggleDarkMode = () => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const toggleFocusMode = () => {
    setSettings(prev => ({ ...prev, focusMode: !prev.focusMode }));
  };

  const exportData = () => {
    const dataToExport = {
      entries,
      settings,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nopepad-export-${formatDate(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string);
        if (importedData.entries) {
          setEntries(importedData.entries);
        }
        if (importedData.settings) {
          setSettings(importedData.settings);
        }
        alert('Data imported successfully!');
      } catch (error) {
        alert('Error importing data. Please check the file format.');
      }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset input
  };

  const completedCount = todayEntries.filter(entry => entry.completed).length;
  const totalCount = todayEntries.length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Header
          darkMode={settings.darkMode}
          focusMode={settings.focusMode}
          onToggleDarkMode={toggleDarkMode}
          onToggleFocusMode={toggleFocusMode}
          onExport={exportData}
          onImport={importData}
        />

        <div className="space-y-8">
          <NopeEntry onAddNope={addNope} />

          {todayEntries.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Today's No\'s
                </h2>
                {totalCount > 0 && (
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium text-green-600 dark:text-green-400">
                      {completedCount}
                    </span>
                    <span className="mx-1">/</span>
                    <span>{totalCount}</span>
                    <span className="ml-1">successfully noped</span>
                  </div>
                )}
              </div>
              <div className="space-y-3">
                {todayEntries.map(entry => (
                  <NopeCard
                    key={entry.id}
                    entry={entry}
                    onRemove={removeNope}
                    onToggleComplete={toggleComplete}
                  />
                ))}
              </div>
            </div>
          )}

          {!settings.focusMode && (
            <>
              <Reflections entries={entries} />
              <PastEntries 
                entries={entries} 
                onRemoveEntry={removePastEntry}
                onToggleComplete={togglePastComplete}
              />
            </>
          )}

          {settings.focusMode && todayEntries.length === 0 && (
            <div className="text-center py-16 text-gray-500 dark:text-gray-400">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-lg font-medium mb-2">Focus Mode Active</h3>
              <p>What will you choose not to do today?</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;