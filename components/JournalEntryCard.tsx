
import React from 'react';
import { JournalEntry, Sentiment } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface JournalEntryCardProps {
  entry: JournalEntry;
}

const sentimentConfig = {
  [Sentiment.POSITIVE]: {
    emoji: '😊',
    colorClasses: 'bg-green-100/50 dark:bg-green-900/30 border-green-400 dark:border-green-600',
    textColor: 'text-green-800 dark:text-green-300'
  },
  [Sentiment.NEUTRAL]: {
    emoji: '😐',
    colorClasses: 'bg-slate-100/50 dark:bg-slate-800/40 border-slate-400 dark:border-slate-600',
    textColor: 'text-slate-800 dark:text-slate-300'
  },
  [Sentiment.NEGATIVE]: {
    emoji: '😟',
    colorClasses: 'bg-red-100/50 dark:bg-red-900/30 border-red-400 dark:border-red-600',
    textColor: 'text-red-800 dark:text-red-300'
  },
};

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-4">
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
        <div className="space-y-2">
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
        </div>
        <div className="flex flex-wrap gap-2">
            <div className="h-6 w-20 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
            <div className="h-6 w-24 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
        </div>
    </div>
);

const JournalEntryCard: React.FC<JournalEntryCardProps> = ({ entry }) => {
  const config = entry.analysis ? sentimentConfig[entry.analysis.sentiment] : sentimentConfig[Sentiment.NEUTRAL];

  return (
    <article className={`border-l-4 p-5 rounded-r-lg transition-all duration-300 shadow-md ${config.colorClasses}`}>
      <header className="flex justify-between items-start mb-2">
        <div>
          <h3 className={`text-xl font-bold ${config.textColor}`}>
            {entry.analysis?.emotion || 'Feeling...'}
          </h3>
          <time className="text-sm text-slate-500 dark:text-slate-400">
            {entry.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
        </div>
        {entry.analysis && (
          <div className="text-3xl" title={entry.analysis.sentiment}>{config.emoji}</div>
        )}
      </header>

      <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed my-4">{entry.text}</p>
      
      <footer className="border-t border-slate-300/50 dark:border-slate-700/50 pt-4 mt-4">
        {entry.isAnalyzing ? <LoadingSkeleton /> : entry.analysis && (
          <div className="space-y-3">
            <div className="flex items-center text-sm text-indigo-800 dark:text-indigo-300 italic">
              <SparklesIcon className="w-4 h-4 mr-2 flex-shrink-0" />
              <p>"{entry.analysis.summary}"</p>
            </div>
            {entry.analysis.keywords.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {entry.analysis.keywords.map((keyword, index) => (
                  <span key={index} className="px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-200/50 dark:bg-slate-700/50 rounded-full">
                    {keyword}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </footer>
    </article>
  );
};

export default JournalEntryCard;
