import React, { useState, useEffect } from 'react';
import { JournalEntry, Analysis, User } from './types';
import { analyzeJournalEntry } from './services/geminiService';
import AuthPage from './components/AuthPage';
import Header from './components/Header';
import JournalPage from './pages/JournalPage';
import InsightsPage from './pages/InsightsPage';

type View = 'journal' | 'insights';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [view, setView] = useState<View>('journal');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const sessionUser = localStorage.getItem('innerecho-session');
      if (sessionUser) {
        setUser(JSON.parse(sessionUser));
      }
    } catch (error) {
      console.error("Failed to parse user session from local storage:", error);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
      try {
        const storedEntries = localStorage.getItem(`innerecho-entries-${user.username}`);
        if (storedEntries) {
          const parsedEntries: JournalEntry[] = JSON.parse(storedEntries).map((entry: any) => ({
            ...entry,
            date: new Date(entry.date),
          }));
          setEntries(parsedEntries);
        } else {
          setEntries([]); // Clear entries if none are found for the new user
        }
      } catch (error) {
        console.error("Failed to load entries from local storage:", error);
        setEntries([]);
      }
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`innerecho-entries-${user.username}`, JSON.stringify(entries));
    }
  }, [entries, user]);

  const handleLogin = async (username: string, password_raw: string) => {
    const storedUsers = localStorage.getItem('innerechoUsers');
    const users = storedUsers ? JSON.parse(storedUsers) : [];
    const foundUser = users.find(
      (u: any) => u.username === username && u.password === password_raw
    );

    if (foundUser) {
      const sessionUser = { username: foundUser.username };
      localStorage.setItem('innerecho-session', JSON.stringify(sessionUser));
      setUser(sessionUser);
    } else {
      throw new Error('Invalid username or password.');
    }
  };

  const handleRegister = async (username: string, email: string, password_raw: string) => {
    const storedUsers = localStorage.getItem('innerechoUsers');
    const users = storedUsers ? JSON.parse(storedUsers) : [];
    const existingUser = users.find((u: any) => u.username === username);

    if (existingUser) {
      throw new Error('Username already exists. Please choose another one.');
    }

    const newUser = { username, email, password: password_raw };
    users.push(newUser);
    localStorage.setItem('innerechoUsers', JSON.stringify(users));

    // Automatically log in after registration
    const sessionUser = { username: newUser.username };
    localStorage.setItem('innerecho-session', JSON.stringify(sessionUser));
    setUser(sessionUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('innerecho-session');
    setUser(null);
    setEntries([]);
  };

  const addEntry = async (text: string) => {
    const newEntry: JournalEntry = {
      id: new Date().toISOString(),
      date: new Date(),
      text,
      isAnalyzing: true,
      analysis: null,
    };

    setEntries(prevEntries => [newEntry, ...prevEntries]);

    try {
      const analysis: Analysis = await analyzeJournalEntry(text);
      setEntries(prevEntries =>
        prevEntries.map(entry =>
          entry.id === newEntry.id ? { ...entry, analysis, isAnalyzing: false } : entry
        )
      );
    } catch (error) {
      console.error("Failed to analyze entry:", error);
      setEntries(prevEntries =>
        prevEntries.map(entry =>
          entry.id === newEntry.id ? { ...entry, isAnalyzing: false } : entry
        )
      );
    }
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <AuthPage onLogin={handleLogin} onRegister={handleRegister} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Header user={user} onLogout={handleLogout} currentView={view} setView={setView} />
      <main className="container mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
        {view === 'journal' ? (
          <JournalPage entries={entries} addEntry={addEntry} />
        ) : (
          <InsightsPage entries={entries} />
        )}
      </main>
    </div>
  );
};

export default App;