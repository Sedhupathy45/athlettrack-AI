import React, { useState } from 'react';
import { Zap, Calendar, CheckCircle, Loader } from 'lucide-react';
import { generateTrainingPlan } from '../services/mockAI';
import './TrainingPlans.css';

const TrainingPlans = () => {
    const [loading, setLoading] = useState(false);
    const [plan, setPlan] = useState(null);

    // Mock user profile access (normally via Context/Redux)
    const userProfile = {
        sport: 'Cricket',
        goal: 'Improve Agility'
    };

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const newPlan = await generateTrainingPlan(userProfile);
            setPlan(newPlan);
        } catch (error) {
            console.error("AI Error", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="plans-page fade-in">
            <header className="page-header">
                <h1>Training Plans <span className="text-gradient">AI</span></h1>
                <p className="text-muted">Generate personalized workout schedules based on your goals.</p>
            </header>

            {!plan && (
                <div className="empty-state text-center card">
                    <Zap size={48} color="var(--accent)" style={{ margin: '0 0 1rem' }} />
                    <h2>No Active Plan</h2>
                    <p className="text-muted">Let our AI analyze your profile and create the perfect routine.</p>
                    <button
                        className="btn btn-primary"
                        onClick={handleGenerate}
                        disabled={loading}
                        style={{ marginTop: '1.5rem' }}
                    >
                        {loading ? <><Loader className="spin" size={20} /> Generating...</> : 'Generate AI Plan'}
                    </button>
                </div>
            )}

            {plan && (
                <div className="plan-content animate-fade-in">
                    <div className="plan-header-card card">
                        <div className="flex-between">
                            <div>
                                <h2>{plan.title}</h2>
                                <p className="text-muted">{plan.description}</p>
                            </div>
                            <button className="btn btn-outline" onClick={handleGenerate} disabled={loading}>
                                {loading ? 'Regenerating...' : 'Regenerate'}
                            </button>
                        </div>
                    </div>

                    <div className="week-grid">
                        {plan.weeklySchedule.map((day, index) => (
                            <div key={index} className="day-card card">
                                <div className="day-header">
                                    <span className="day-name">{day.day}</span>
                                    {day.focus === 'Rest' ?
                                        <span className="badge badge-rest">Rest</span> :
                                        <span className="badge badge-active">Active</span>
                                    }
                                </div>
                                <h4 className="focus-title">{day.focus}</h4>
                                <ul className="exercise-list">
                                    {day.exercises.map((ex, i) => (
                                        <li key={i}><CheckCircle size={14} color="var(--primary)" /> {ex}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TrainingPlans;
