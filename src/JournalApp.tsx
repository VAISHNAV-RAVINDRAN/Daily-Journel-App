import React, { useState, useEffect } from 'react';
import './JournalApp.css';

interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: 'happy' | 'calm' | 'thoughtful' | 'sad' | 'peaceful';
  timestamp: number;
}

export const JournalApp: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<'happy' | 'calm' | 'thoughtful' | 'sad' | 'peaceful'>('calm');
  const [view, setView] = useState<'write' | 'read'>('write');

  // Load entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('journalEntries');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  // Save entries to localStorage
  const saveEntries = (newEntries: JournalEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('journalEntries', JSON.stringify(newEntries));
  };

  // Get entry for selected date
  const getTodayEntry = () => {
    return entries.find((e) => e.date === selectedDate);
  };

  // Handle save entry
  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      alert('Please add a title and content');
      return;
    }

    const existingIndex = entries.findIndex((e) => e.date === selectedDate);
    const newEntry: JournalEntry = {
      id: `${selectedDate}-${mood}`,
      date: selectedDate,
      title,
      content,
      mood,
      timestamp: Date.now(),
    };

    let updated: JournalEntry[];
    if (existingIndex >= 0) {
      updated = [...entries];
      updated[existingIndex] = newEntry;
    } else {
      updated = [...entries, newEntry];
    }

    saveEntries(updated);
    setTitle('');
    setContent('');
    setMood('calm');
    alert('✓ Entry saved successfully!');
  };

  // Handle delete entry
  const handleDelete = (date: string) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      const updated = entries.filter((e) => e.date !== date);
      saveEntries(updated);
      if (date === selectedDate) {
        setTitle('');
        setContent('');
      }
    }
  };

  // Load entry for selected date
  const handleLoadEntry = (date: string) => {
    setSelectedDate(date);
    const entry = entries.find((e) => e.date === date);
    if (entry) {
      setTitle(entry.title);
      setContent(entry.content);
      setMood(entry.mood);
    } else {
      setTitle('');
      setContent('');
      setMood('calm');
    }
    setView('write');
  };

  // Get mood emoji
  const getMoodEmoji = (m: string) => {
    const moods: Record<string, string> = {
      happy: '😊',
      calm: '😌',
      thoughtful: '🤔',
      sad: '😢',
      peaceful: '🕊️',
    };
    return moods[m] || '😌';
  };

  const todayEntry = getTodayEntry();

  return (
    <div className="journal-app">
      {/* Header */}
      <header className="journal-header">
        <h1>🌸 Daily Journal</h1>
        <p>A space for your thoughts and feelings</p>
      </header>

      <div className="journal-container">
        {/* Sidebar - All Entries */}
        <aside className="journal-sidebar">
          <h3>Your Entries</h3>
          <div className="entries-list">
            {entries.length === 0 ? (
              <p className="no-entries">Start your first entry today</p>
            ) : (
              entries
                .sort((a, b) => b.timestamp - a.timestamp)
                .map((entry) => (
                  <div
                    key={entry.id}
                    className={`entry-item ${entry.date === selectedDate ? 'active' : ''}`}
                    onClick={() => handleLoadEntry(entry.date)}
                  >
                    <div className="entry-date">
                      {new Date(entry.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                    <div className="entry-preview">
                      <div className="entry-mood">{getMoodEmoji(entry.mood)}</div>
                      <div className="entry-title-preview">{entry.title}</div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="journal-main">
          {/* View Toggle */}
          <div className="view-toggle">
            <button
              className={`toggle-btn ${view === 'write' ? 'active' : ''}`}
              onClick={() => setView('write')}
            >
              ✏️ Write
            </button>
            <button
              className={`toggle-btn ${view === 'read' ? 'active' : ''}`}
              onClick={() => setView('read')}
            >
              📖 Read
            </button>
          </div>

          {/* Write View */}
          {view === 'write' && (
            <div className="write-section">
              <div className="write-header">
                <div className="date-input-group">
                  <label>Date:</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                {todayEntry && (
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(selectedDate)}
                  >
                    🗑️ Delete
                  </button>
                )}
              </div>

              <div className="mood-selector">
                <label>How are you feeling?</label>
                <div className="mood-buttons">
                  {(['happy', 'calm', 'thoughtful', 'sad', 'peaceful'] as const).map((m) => (
                    <button
                      key={m}
                      className={`mood-btn ${mood === m ? 'selected' : ''}`}
                      onClick={() => setMood(m)}
                      title={m}
                    >
                      {getMoodEmoji(m)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                  id="title"
                  type="text"
                  placeholder="Give your entry a title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="title-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="content">Your Thoughts</label>
                <textarea
                  id="content"
                  placeholder="Write your thoughts, feelings, and observations for today..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="content-textarea"
                  rows={10}
                />
              </div>

              <button className="save-btn" onClick={handleSave}>
                💾 Save Entry
              </button>
            </div>
          )}

          {/* Read View */}
          {view === 'read' && (
            <div className="read-section">
              {entries.length === 0 ? (
                <div className="empty-state">
                  <p>No entries yet. Start writing your first thought! 📝</p>
                </div>
              ) : (
                <div className="entries-timeline">
                  {entries
                    .sort((a, b) => b.timestamp - a.timestamp)
                    .map((entry) => (
                      <div key={entry.id} className="timeline-entry">
                        <div className="timeline-date">
                          {new Date(entry.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </div>
                        <div className="timeline-mood">{getMoodEmoji(entry.mood)}</div>
                        <div className="timeline-content">
                          <h3>{entry.title}</h3>
                          <p>{entry.content}</p>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
