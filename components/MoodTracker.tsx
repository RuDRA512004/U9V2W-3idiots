
import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { JournalEntry, Sentiment } from '../types';

interface MoodTrackerProps {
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

    // label is the timestamp
    const date = new Date(label);
    const formattedDate = date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return (
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-lg">
        <p className="label font-semibold">{`${formattedDate}`}</p>
        <p className="intro" style={{ color: payload[0].color }}>{`Mood: ${mood}`}</p>
      </div>
    );
  }
  return null;
};


const MoodTracker: React.FC<MoodTrackerProps> = ({ entries }) => {
  const { data, timeSpan, hasEntries } = useMemo(() => {
    const now = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const weeklyEntries = entries
      .filter(entry => entry.date >= sevenDaysAgo)
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    let entriesForChart = [...weeklyEntries];

    if (weeklyEntries.length === 1) {
      const singleEntry = weeklyEntries[0];
      const dayBefore = new Date(singleEntry.date.getTime() - 24 * 60 * 60 * 1000);
      
      const dummyEntry: Partial<JournalEntry> = {
        date: dayBefore,
        analysis: {
          sentiment: Sentiment.NEUTRAL,
          summary: 'Placeholder',
          emotion: 'Neutral',
          keywords: [],
        },
      };
      
      entriesForChart.unshift(dummyEntry as JournalEntry);
    }
    
    const chartData = entriesForChart.map(entry => ({
      timestamp: entry.date.getTime(),
      score: sentimentToScore(entry.analysis?.sentiment),
    }));

    const calculatedTimeSpan = chartData.length > 1
      ? chartData[chartData.length - 1].timestamp - chartData[0].timestamp
      : 0;

    return { data: chartData, timeSpan: calculatedTimeSpan, hasEntries: weeklyEntries.length > 0 };
  }, [entries]);

  const formatXAxisTick = (unixTime: number) => {
    const date = new Date(unixTime);
    const twoDaysInMillis = 2 * 24 * 60 * 60 * 1000;

    // If the total time span of data is less than 48 hours, show time. Otherwise, show date.
    if (timeSpan < twoDaysInMillis) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };


  return (
    <section className="bg-white dark:bg-slate-800/50 rounded-xl shadow-lg p-6 backdrop-blur-sm">
      <h2 className="text-2xl font-bold mb-4 text-slate-700 dark:text-slate-300">Your Mood This Week</h2>
      <div style={{ width: '100%', height: 300 }}>
        {!hasEntries ? (
          <div className="flex items-center justify-center text-center h-full">
            <p className="text-slate-500 dark:text-slate-400 px-4">
              No analyzed entries in the last 7 days. Write an entry to start tracking your weekly mood.
            </p>
          </div>
        ) : (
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
                name="Weekly Mood"
                stroke="#4f46e5"
                strokeWidth={2}
                dot={{ r: 4, fill: '#4f46e5' }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
};

export default MoodTracker;