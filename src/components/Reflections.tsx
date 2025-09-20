import React from 'react';
import { TrendingUp, Target, Award, Clock, CheckCircle } from 'lucide-react';
import { DailyEntries } from '../types';
import { getStreakData } from '../utils/dateUtils';

interface ReflectionsProps {
  entries: DailyEntries;
}

export const Reflections: React.FC<ReflectionsProps> = ({ entries }) => {
  const stats = getStreakData(entries);

  const reflections = [
    {
      icon: <Award className="text-green-600\" size={24} />,
      text: `You've successfully said NO ${stats.totalNopes} times`,
      subtext: "Every boundary you set is a victory for your priorities"
    },
    {
      icon: <Clock className="text-blue-600" size={24} />,
      text: `Active for ${stats.activeDays} ${stats.activeDays === 1 ? 'day' : 'days'}`,
      subtext: "Consistency in setting boundaries builds lasting change"
    }
  ];

  if (stats.completedNopes > 0) {
    const successRate = Math.round((stats.completedNopes / stats.totalNopes) * 100);
    reflections.push({
      icon: <CheckCircle className="text-emerald-600\" size={24} />,
      text: `${stats.completedNopes} successful nos (${successRate}% success rate)`,
      subtext: "Each completed boundary strengthens your discipline"
    });
  }

  if (stats.recentStreak > 1) {
    reflections.push({
      icon: <TrendingUp className="text-purple-600" size={24} />,
      text: `${stats.recentStreak} day streak of mindful nos`,
      subtext: "Your discipline is building momentum"
    });
  }

  if (stats.mostCommonNope && stats.mostCommonNope.count > 2) {
    reflections.push({
      icon: <Target className="text-red-600\" size={24} />,
      text: `Biggest challenge: "${stats.mostCommonNope.text}" - ${stats.mostCommonNope.count} times`,
      subtext: "Recognizing patterns is the first step to lasting change"
    });
  }

  if (stats.totalNopes === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center border border-gray-200 dark:border-gray-700">
        <div className="text-6xl mb-4">🌱</div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          Your reflection garden awaits
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Start tracking your nos to see meaningful insights about your boundaries and growth.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
        <TrendingUp size={20} />
        Reflections
      </h2>
      
      <div className="grid gap-4">
        {reflections.map((reflection, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                {reflection.icon}
              </div>
              <div>
                <p className="text-lg font-medium text-gray-900 dark:text-white mb-1">
                  {reflection.text}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {reflection.subtext}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};