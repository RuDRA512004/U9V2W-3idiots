
import React, { useState } from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface JournalEditorProps {
  addEntry: (text: string) => void;
}

const JournalEditor: React.FC<JournalEditorProps> = ({ addEntry }) => {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isSubmitting) {
      setIsSubmitting(true);
      try {
        await addEntry(text);
        setText('');
      } catch (error) {
        console.error("Failed to add entry:", error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-xl shadow-lg p-6 backdrop-blur-sm">
      <h2 className="text-2xl font-bold mb-4 text-slate-700 dark:text-slate-300">What's on your mind?</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Pour out your daily thoughts here..."
          className="w-full h-32 p-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-indigo-500 rounded-lg transition-colors duration-300 resize-none"
          disabled={isSubmitting}
        />
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={!text.trim() || isSubmitting}
            className="flex items-center justify-center px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 dark:disabled:bg-indigo-800 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <PlusIcon className="w-5 h-5 mr-2" />
                Add Entry
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JournalEditor;
