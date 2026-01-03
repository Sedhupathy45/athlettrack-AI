import React from 'react';
import { Activity, Flame, Trophy, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard fade-in">
            <header className="dashboard-header">
                <h1>Welcome Back, <span className="text-gradient">Athlete</span></h1>
                <p className="text-muted">Here's your daily breakdown.</p>
            </header>

            <div className="stats-grid">
                <StatCard
                    icon={<Flame color="#ff6b6b" />}
                    label="Calories Burned"
                    value="1,240"
                    unit="kcal"
                />
                <StatCard
                    icon={<Activity color="var(--primary)" />}
                    label="Avg Heart Rate"
                    value="72"
                    unit="bpm"
                />
                <StatCard
                    icon={<Trophy color="#fecca7" />}
                    label="Workouts Completed"
                    value="12"
                    unit="this month"
                />
                <StatCard
                    icon={<TrendingUp color="var(--accent)" />}
                    label="Performance"
                    value="+15%"
                    unit="vs last week"
                />
            </div>

            <div className="dashboard-content">
                <div className="card recent-activity">
                    <h3>Recent Activity</h3>
                    <ul className="activity-list">
                        <li className="activity-item">
                            <span className="activity-icon">🏃</span>
                            <div className="activity-info">
                                <h4>Interval Running</h4>
                                <p>Today, 6:00 AM • 45 mins</p>
                            </div>
                            <span className="activity-value">5.2 km</span>
                        </li>
                        <li className="activity-item">
                            <span className="activity-icon">🏏</span>
                            <div className="activity-info">
                                <h4>Net Practice</h4>
                                <p>Yesterday, 5:00 PM • 90 mins</p>
                            </div>
                            <span className="activity-value">High Intensity</span>
                        </li>
                    </ul>
                </div>

                <div className="card today-plan">
                    <h3>Today's Plan</h3>
                    <div className="plan-summary">
                        <h4>Strength & Conditioning</h4>
                        <p>Leg Day Focus - Squats, Lunges, Box Jumps</p>
                        <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>Start Workout</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, unit }) => (
    <div className="card stat-card">
        <div className="stat-header">
            <div className="stat-icon-bg">{icon}</div>
            <span className="stat-label">{label}</span>
        </div>
        <div className="stat-value-container">
            <span className="stat-value">{value}</span>
            <span className="stat-unit">{unit}</span>
        </div>
    </div>
);

export default Dashboard;
