import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ROLE_DETAILS } from '../utils/roles';
import { Navigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, Settings, Activity } from 'lucide-react';
import './RoleDashboard.css';

export default function RoleDashboard() {
    const { user, isLoading } = useAuth();

    if (isLoading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    const roleData = ROLE_DETAILS[user.role] || {};

    return (
        <div className="dashboard-container container">
            <header className="dashboard-header">
                <div>
                    <h1 className="text-2xl font-bold">Dashboard</h1>
                    <p className="text-slate-400">Welcome back, {user.name} ({user.role})</p>
                </div>
                <div className="dashboard-actions">
                    <button className="btn btn-primary">
                        <LayoutDashboard size={18} /> Overview
                    </button>
                </div>
            </header>

            <div className="stats-grid">
                <div className="stat-card glass">
                    <div className="stat-icon bg-indigo-500/20 text-indigo-400">
                        <ShoppingBag size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Total Orders</h3>
                        <p>1,245</p>
                    </div>
                </div>
                <div className="stat-card glass">
                    <div className="stat-icon bg-emerald-500/20 text-emerald-400">
                        <Activity size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>Active Tasks</h3>
                        <p>45</p>
                    </div>
                </div>
                <div className="stat-card glass">
                    <div className="stat-icon bg-orange-500/20 text-orange-400">
                        <Users size={24} />
                    </div>
                    <div className="stat-info">
                        <h3>New Customers</h3>
                        <p>128</p>
                    </div>
                </div>
            </div>

            <div className="content-grid">
                <div className="main-panel glass-panel p-8">
                    <h2 className="text-xl font-bold mb-4">Role Permissions & Access</h2>
                    <div className="permissions-list">
                        {roleData.permissions?.map((perm) => (
                            <div key={perm} className="permission-item">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                {perm.replace(/_/g, ' ').toUpperCase()}
                            </div>
                        ))}
                    </div>

                    <div className="alert-box mt-4">
                        This is a role-specific view for <strong>{user.role}</strong>.
                        The actions available here are filtered by your permissions.
                    </div>
                </div>

                <div className="side-panel glass-panel p-8">
                    <h3 className="font-bold mb-4">Recent Activity</h3>
                    <ul className="activity-list space-y-3">
                        <li className="text-sm text-slate-400">Order #1234 completed</li>
                        <li className="text-sm text-slate-400">New staff member added</li>
                        <li className="text-sm text-slate-400">System update scheduled</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
