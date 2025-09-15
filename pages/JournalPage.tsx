import React from 'react';
import { JournalEntry } from '../types';
import JournalEditor from '../components/JournalEditor';
import JournalList from '../components/JournalList';

interface JournalPageProps {
  entries: JournalEntry[];
  addEntry: (text: string) => Promise<void>;
}

const JournalPage: React.FC<JournalPageProps> = ({ entries, addEntry }) => {
  return (
    <div className="space-y-8">
      <JournalEditor addEntry={addEntry} />
      
      {entries.length > 0 ? (
        <JournalList entries={entries} />
      ) : (
         <div className="text-center py-16 px-4 bg-white dark:bg-slate-800 rounded-lg shadow-md mt-8">
            <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-300">Your Journal is Empty</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Write your first entry above to begin your journey.</p>
         </div>
      )}
    </div>
  );
};

export default JournalPage;
