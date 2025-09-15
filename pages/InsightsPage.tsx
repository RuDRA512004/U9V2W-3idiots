import React, { useMemo } from 'react';
import { JournalEntry } from '../types';
import MoodTracker from '../components/MoodTracker';
import WeeklySummary from '../components/WeeklySummary';
import DailyMoodChart from '../components/DailyMoodChart';

interface InsightsPageProps {
  entries: JournalEntry[];
}

const InsightsPage: React.FC<InsightsPageProps> = ({ entries }) => {
  const analyzedEntries = useMemo(() =>
    entries.filter(entry => entry.analysis && !entry.isAnalyzing),
    [entries]
  );

  return (
    <div className="space-y-8">
      {analyzedEntries.length > 1 ? (
        <>
            <MoodTracker entries={analyzedEntries} />
            <DailyMoodChart entries={analyzedEntries} />
            <WeeklySummary entries={entries} />
        </>
      ) : (
        <div className="text-center py-16 px-4 bg-white dark:bg-slate-800 rounded-lg shadow-md">
           <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-300">Not Enough Data for Insights</h3>
           <p className="mt-2 text-slate-500 dark:text-slate-400">Write and analyze at least two entries to unlock your mood tapestry and AI reflections.</p>
        </div>
      )}
    </div>
  );
};

export default InsightsPage;