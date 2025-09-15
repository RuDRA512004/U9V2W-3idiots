
import React, { useState, useMemo } from 'react';
import { JournalEntry } from '../types';
import { generateInsightsSummary } from '../services/geminiService';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface WeeklySummaryProps {
  entries: JournalEntry[];
}

type Period = 'week' | 'month';

const WeeklySummary: React.FC<WeeklySummaryProps> = ({ entries }) => {
  const [period, setPeriod] = useState<Period>('week');
  const [summary, setSummary] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const filteredEntries = useMemo(() => {
    const now = new Date();
    let startDate = new Date();

    if (period === 'week') {
      startDate.setDate(now.getDate() - 7);
    } else { // month
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }
    
    return entries.filter(entry => entry.date >= startDate && !entry.isAnalyzing && entry.analysis);
  }, [entries, period]);

  const handleGenerateSummary = async () => {
    if (filteredEntries.length === 0) return;

    setIsGenerating(true);
    setSummary('');
    setError('');
    try {
      const sortedEntries = [...filteredEntries].sort((a, b) => a.date.getTime() - b.date.getTime());
      const result = await generateInsightsSummary(sortedEntries, period);
      setSummary(result);
    } catch (err) {
      setError('An error occurred while generating your summary. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const PeriodButton: React.FC<{ value: Period, children: React.ReactNode }> = ({ value, children }) => (
    <button
      onClick={() => setPeriod(value)}
      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
        period === value
          ? 'bg-indigo-600 text-white'
          : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
      }`}
    >
      {children}
    </button>
  );

  return (
    <section className="bg-white dark:bg-slate-800/50 rounded-xl shadow-lg p-6 backdrop-blur-sm">
      <h2 className="text-2xl font-bold mb-4 text-slate-700 dark:text-slate-300">Your AI Reflection</h2>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-2">
            <PeriodButton value="week">Last 7 Days</PeriodButton>
            <PeriodButton value="month">This Month</PeriodButton>
        </div>
        <button
          onClick={handleGenerateSummary}
          disabled={isGenerating || filteredEntries.length === 0}
          className="flex items-center justify-center px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 dark:disabled:bg-indigo-800 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isGenerating ? (
             <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Reflecting...
              </>
          ) : (
            'Generate Summary'
          )}
        </button>
      </div>

      {summary && !isGenerating && (
        <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg border-l-4 border-indigo-400">
          <div className="flex">
            <div className="flex-shrink-0">
                <BrainCircuitIcon className="h-6 w-6 text-indigo-500" aria-hidden="true" />
            </div>
            <div className="ml-3">
                <p className="text-sm text-indigo-800 dark:text-indigo-200 whitespace-pre-wrap leading-relaxed">{summary}</p>
            </div>
          </div>
        </div>
      )}

      {error && !isGenerating && (
         <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/30 rounded-lg text-sm text-red-700 dark:text-red-200">
            {error}
         </div>
      )}

      {!summary && !isGenerating && (
        <div className="mt-6 text-center text-slate-500 dark:text-slate-400">
            <p>
                {filteredEntries.length > 0
                ? `You have ${filteredEntries.length} entries for this period. Generate a summary to see your reflection!`
                : `No entries found for this period. Write some more to unlock your AI reflection.`}
            </p>
        </div>
      )}
    </section>
  );
};

export default WeeklySummary;
