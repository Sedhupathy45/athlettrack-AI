import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Activity, Calendar, User, LogOut, ChevronRight, ChevronLeft } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <Activity className="sidebar-logo" color="var(--primary)" size={24} />
                {!collapsed && <span className="logo-text">AthleteTrack</span>}
                <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
                    {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/app" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    {!collapsed && <span>Dashboard</span>}
                </NavLink>
                <NavLink to="/app/performance" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <Activity size={20} />
                    {!collapsed && <span>Performance</span>}
                </NavLink>
                <NavLink to="/app/plans" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <Calendar size={20} />
                    {!collapsed && <span>Plans</span>}
                </NavLink>
                <NavLink to="/app/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                    <User size={20} />
                    {!collapsed && <span>Profile</span>}
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <button className="sidebar-link logout-btn">
                    <LogOut size={20} />
                    {!collapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
