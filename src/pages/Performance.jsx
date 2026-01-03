import React from 'react';
import { TrendingUp, Award, Activity } from 'lucide-react';
import './Performance.css';

const Performance = () => {
    // Mock Data
    const weeklyData = [
        { day: 'Mon', val: 65 },
        { day: 'Tue', val: 80 },
        { day: 'Wed', val: 45 },
        { day: 'Thu', val: 90 },
        { day: 'Fri', val: 75 },
        { day: 'Sat', val: 100 },
        { day: 'Sun', val: 30 },
    ];

    return (
        <div className="performance-page fade-in">
            <header className="page-header">
                <h1>Performance Analytics</h1>
                <p className="text-muted">Track your growth and analyze metrics over time.</p>
            </header>

            <div className="perf-grid">
                {/* Weekly Progress Chart */}
                <div className="card chart-card">
                    <h3><Activity size={20} color="var(--primary)" /> Weekly Activity Intensity</h3>
                    <div className="bar-chart">
                        {weeklyData.map((d, i) => (
                            <div key={i} className="bar-group">
                                <div className="bar-container">
                                    <div
                                        className="bar"
                                        style={{ height: `${d.val}%`, animationDelay: `${i * 0.1}s` }}
                                        data-value={d.val}
                                    ></div>
                                </div>
                                <span className="bar-label">{d.day}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stats & Records */}
                <div className="card records-card">
                    <h3><Award size={20} color="gold" /> Personal Records</h3>
                    <div className="records-list">
                        <div className="record-item">
                            <span className="record-title">Fastest 5K</span>
                            <span className="record-value">22:14</span>
                        </div>
                        <div className="record-item">
                            <span className="record-title">Max Deadlift</span>
                            <span className="record-value">140 kg</span>
                        </div>
                        <div className="record-item">
                            <span className="record-title">Longest Streak</span>
                            <span className="record-value">14 Days</span>
                        </div>
                    </div>

                    <div className="goal-progress">
                        <h4>Goal Completion</h4>
                        <div className="progress-bar-bg">
                            <div className="progress-bar-fill" style={{ width: '75%' }}></div>
                        </div>
                        <span className="progress-text">75% to Weekly Goal</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Performance;
