import React, { useState } from 'react';

const Sidebar = ({ range, notes, onAddNote }) => {
    const [text, setText] = useState('');

    // 1. UNIQUE FEATURE: Range Calculator
    const getSelectedRangeText = () => {
        if (!range.start) return "Select a date to start planning";
        if (!range.end) return `Starting from ${range.start.toDateString()}`;

        const diffTime = Math.abs(range.end - range.start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        return `Planning a ${diffDays}-day adventure`;
    };

    const handleSave = () => {
        if (text.trim()) {
            onAddNote(text);
            setText(''); // Clear input after saving
        }
    };

    // Get notes for the currently selected start date
    const activeDateKey = range.start ? range.start.toDateString() : null;
    const currentNotes = activeDateKey ? (notes[activeDateKey] || []) : [];

    return (
        <aside className="cal-sidebar">
            <div className="sidebar-header">
                <h2>Notes & Plans</h2>
                {/* Visual badge for range selection */}
                <div className={`range-badge ${range.end ? 'active' : ''}`}>
                    {getSelectedRangeText()}
                </div>
            </div>

            <div className="note-input-section">
                <textarea
                    placeholder={range.start ? "What's the plan for this day?" : "Click a date first..."}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={!range.start}
                    className="note-textarea"
                />
                <button
                    onClick={handleSave}
                    disabled={!range.start || !text.trim()}
                    className="save-btn"
                >
                    Save Note
                </button>
            </div>

            <div className="notes-display">
                {activeDateKey && (
                    <div className="active-date-label">
                        <strong>Viewing:</strong> {activeDateKey}
                    </div>
                )}

                {currentNotes.length > 0 ? (
                    <ul className="notes-list">
                        {currentNotes.map((note, index) => (
                            <li key={index} className="note-item">
                                <span className="note-bullet">✦</span> {note}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="no-notes">No notes for this date yet.</p>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;