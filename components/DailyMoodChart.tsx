import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { JournalEntry, Sentiment } from '../types';

interface DailyMoodChartProps {
  entries: JournalEntry[];
}

const sentimentToScore = (sentiment: Sentiment | undefined | null): number | null => {
  if (!sentiment) return null;
  switch (sentiment) {
    case Sentiment.POSITIVE: return 1;
    case Sentiment.NEUTRAL: return 0;
    case Sentiment.NEGATIVE: return -1;
    default: return null;
  }
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const score = payload[0].value;
    let mood = "Neutral";
    if (score === 1) mood = "Positive";
    if (score === -1) mood = "Negative";
    
    const date = new Date(label);
    const formattedTime = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    return (
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-lg">
        <p className="label font-semibold">{formattedTime}</p>
        <p className="intro" style={{ color: payload[0].color }}>{`Mood: ${mood}`}</p>
      </div>
    );
  }
  return null;
};

const DailyMoodChart: React.FC<DailyMoodChartProps> = ({ entries }) => {
  const [selectedDate, setSelectedDate] = useState<string>('');

  const { availableDates, data } = useMemo(() => {
    const dateMap = new Map<string, string>();
    entries.forEach(entry => {
        const dateStr = entry.date.toISOString().split('T')[0]; // YYYY-MM-DD
        if (!dateMap.has(dateStr)) {
            dateMap.set(dateStr, entry.date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
        }
    });
    const uniqueDates = Array.from(dateMap.entries()).sort((a,b) => b[0].localeCompare(a[0])); // most recent first

    let chartData = [];
    if (selectedDate) {
        chartData = entries
            .filter(e => e.date.toISOString().split('T')[0] === selectedDate)
            .map(entry => ({
                timestamp: entry.date.getTime(),
                score: sentimentToScore(entry.analysis?.sentiment),
            }))
            .sort((a, b) => a.timestamp - b.timestamp);
    }
    return { availableDates: uniqueDates, data: chartData };
  }, [entries, selectedDate]);

  const formatXAxisTick = (unixTime: number) => {
    const date = new Date(unixTime);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const hasAvailableDates = availableDates.length > 0;

  return (
    <section className="bg-white dark:bg-slate-800/50 rounded-xl shadow-lg p-6 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300">Daily Mood Focus</h2>
        {hasAvailableDates && (
            <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-indigo-500 focus:ring-indigo-500 rounded-lg transition-colors duration-300"
                aria-label="Select a day to view its mood chart"
            >
                <option value="">Select a day...</option>
                {availableDates.map(([iso, formatted]) => <option key={iso} value={iso}>{formatted}</option>)}
            </select>
        )}
      </div>

      <div style={{ width: '100%', height: 300 }}>
        {!hasAvailableDates ? (
            <div className="flex items-center justify-center text-center h-full">
                <p className="text-slate-500 dark:text-slate-400">No daily data available yet.</p>
            </div>
        ) : !selectedDate ? (
            <div className="flex items-center justify-center text-center h-full">
                <p className="text-slate-500 dark:text-slate-400">Select a day from the dropdown to see its mood journey.</p>
            </div>
        ) : data.length > 0 ? (
            <ResponsiveContainer>
                <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.3)" />
                    <XAxis
                        dataKey="timestamp"
                        type="number"
                        scale="time"
                        domain={['dataMin', 'dataMax']}
                        tickFormatter={formatXAxisTick}
                        tick={{ fill: 'rgb(100 116 139)', fontSize: 12 }}
                    />
                    <YAxis
                        domain={[-1.2, 1.2]}
                        ticks={[-1, 0, 1]}
                        tickFormatter={(tick) => {
                            if (tick === 1) return 'Positive';
                            if (tick === 0) return 'Neutral';
                            if (tick === -1) return 'Negative';
                            return '';
                        }}
                        tick={{ fill: 'rgb(100 116 139)', fontSize: 12 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: '14px' }} />
                    <Line
                        type="monotone"
                        dataKey="score"
                        name="Daily Mood"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={{ r: 4, fill: '#10b981' }}
                        activeDot={{ r: 8 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        ) : (
             <div className="flex items-center justify-center text-center h-full">
                <p className="text-slate-500 dark:text-slate-400">No analyzed entries found for the selected day.</p>
            </div>
        )}
      </div>
    </section>
  );
};

export default DailyMoodChart;
