
import React from 'react';
import { JournalEntry } from '../types';
import JournalEntryCard from './JournalEntryCard';

interface JournalListProps {
  entries: JournalEntry[];
}

const JournalList: React.FC<JournalListProps> = ({ entries }) => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6 text-slate-800 dark:text-slate-200">Your Entries</h2>
      <div className="space-y-6">
        {entries.map(entry => (
          <JournalEntryCard key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
};

export default JournalList;
