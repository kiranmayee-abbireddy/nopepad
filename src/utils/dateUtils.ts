export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const formatDisplayDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (formatDate(date) === formatDate(today)) {
    return 'Today';
  } else if (formatDate(date) === formatDate(yesterday)) {
    return 'Yesterday';
  } else {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }
};

export const getStreakData = (entries: { [date: string]: any[] }) => {
  const dates = Object.keys(entries).sort();
  const allEntries = Object.values(entries).flat();
  const totalNopes = allEntries.length;
  const completedNopes = allEntries.filter((entry: any) => entry.completed).length;
  
  // Find most common "no"
  const allTexts = allEntries.map((entry: any) => entry.text.toLowerCase());
  const textCounts: { [key: string]: number } = {};
  allTexts.forEach(text => {
    textCounts[text] = (textCounts[text] || 0) + 1;
  });
  
  const mostCommon = Object.entries(textCounts)
    .sort(([,a], [,b]) => b - a)[0];

  return {
    totalNopes,
    completedNopes,
    activeDays: dates.length,
    mostCommonNope: mostCommon ? { text: mostCommon[0], count: mostCommon[1] } : null,
    recentStreak: calculateRecentStreak(dates)
  };
};

const calculateRecentStreak = (sortedDates: string[]): number => {
  if (sortedDates.length === 0) return 0;
  
  const today = formatDate(new Date());
  let streak = 0;
  let currentDate = new Date();
  
  for (let i = 0; i < 30; i++) { // Check last 30 days
    const dateStr = formatDate(currentDate);
    if (sortedDates.includes(dateStr)) {
      streak++;
    } else {
      break;
    }
    currentDate.setDate(currentDate.getDate() - 1);
  }
  
  return streak;
};