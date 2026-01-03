import React, { useState } from 'react';
import { Save, User } from 'lucide-react';
import './Profile.css';

const Profile = () => {
    const [formData, setFormData] = useState({
        name: 'John Doe',
        email: 'john@example.com',
        sport: 'Cricket',
        role: 'Batsman',
        height: '180',
        weight: '75',
        goal: 'Improve Agility'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Profile Updated Successfully (Mock)!');
    };

    return (
        <div className="profile-page fade-in">
            <header className="page-header">
                <h1>Your Profile</h1>
                <p className="text-muted">Manage your personal information and training goals.</p>
            </header>

            <form className="profile-form card" onSubmit={handleSubmit}>
                <div className="form-section">
                    <h3><User size={20} /> Personal Details</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} />
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Athletic Profile</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Primary Sport</label>
                            <select name="sport" value={formData.sport} onChange={handleChange}>
                                <option value="Cricket">Cricket</option>
                                <option value="Football">Football</option>
                                <option value="Running">Running</option>
                                <option value="Badminton">Badminton</option>
                                <option value="Gym">Gym</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Role / Position</label>
                            <input type="text" name="role" value={formData.role} onChange={handleChange} placeholder="e.g. Bowler, Striker" />
                        </div>
                        <div className="form-group">
                            <label>Height (cm)</label>
                            <input type="number" name="height" value={formData.height} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label>Weight (kg)</label>
                            <input type="number" name="weight" value={formData.weight} onChange={handleChange} />
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Goals</h3>
                    <div className="form-group">
                        <label>Primary Training Goal</label>
                        <textarea
                            name="goal"
                            rows="3"
                            value={formData.goal}
                            onChange={handleChange}
                            placeholder="What do you want to achieve?"
                        ></textarea>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        <Save size={18} /> Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Profile;
