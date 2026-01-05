import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Zap, Shield, Smartphone, Globe,
    ArrowRight, CheckCircle, BarChart3,
    Layers, Clock, Star
} from 'lucide-react';
import './LandingPage.css';

import HeroDashboard from '../assets/hero-dashboard.png';
import MobileAppUI from '../assets/mobile-app.png';

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="bento-card glass"
    >
        <div className="card-icon-wrapper">
            <Icon size={24} />
        </div>
        <h3>{title}</h3>
        <p>{desc}</p>
    </motion.div>
);

const ImageCard = ({ image, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="bento-card glass image-card"
        style={{ backgroundImage: `url(${image})` }}
    >
        <div className="image-card-overlay">
            <h3>{title}</h3>
            <p>{desc}</p>
        </div>
    </motion.div>
);

const StatItem = ({ value, label }) => (
    <div className="stat-item">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
    </div>
);

export default function LandingPage() {
    const navigate = useNavigate();
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <div className="page-layout overflow-hidden">
            {/* Navbar Placeholder to prevent content jump if nav is fixed */}
            <div className="h-16"></div>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-bg-glow"></div>
                <div className="container relative z-10">
                    <div className="hero-grid">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="hero-text"
                        >
                            <div className="hero-badge">
                                <span className="animate-pulse-green"></span>
                                <span>AI-Powered Laundry OS</span>
                            </div>
                            <h1 className="hero-headline">
                                Automate Your <br />
                                <span className="gradient-text">Entire Laundry Business</span>
                            </h1>
                            <p className="hero-subtext">
                                From contactless pickups to automated inventory management.
                                The world's most advanced platform for smart laundromats and dry cleaners.
                            </p>
                            <div className="hero-actions">
                                <button onClick={() => navigate('/login')} className="btn btn-primary btn-lg">
                                    Get Started Now <ArrowRight size={20} />
                                </button>
                                <button className="btn btn-ghost btn-lg">
                                    Watch Demo
                                </button>
                            </div>

                            <div className="hero-trust">
                                <div className="avatars">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="avatar-circle"></div>
                                    ))}
                                </div>
                                <div className="trust-text">
                                    <div className="stars">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="#fbbf24" stroke="none" />)}
                                    </div>
                                    <span>Trusted by 500+ Businesses</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
                            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="hero-visual"
                        >
                            <div className="hero-image-wrapper">
                                <img src={HeroDashboard} alt="LMS Dashboard" className="hero-img glass-panel" />

                                {/* Floating Badges */}
                                <motion.div
                                    animate={{ y: [-10, 10, -10] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="float-card float-1 glass"
                                >
                                    <CheckCircle size={16} className="text-green-400" />
                                    <span>Order #2903 Completed</span>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Grid (Bento Style) */}
            <section className="features-section container">
                <div className="section-header center">
                    <h2>Everything you need to scale</h2>
                    <p>Powerful features built for modern laundry chains.</p>
                </div>

                <div className="bento-grid">
                    <div className="bento-col-large">
                        <FeatureCard
                            icon={Globe}
                            title="Multi-Branch Management"
                            desc="Control all your outlets from a single centralized dashboard. Real-time sync across locations."
                            delay={0.1}
                        />
                        <div className="bento-row">
                            <FeatureCard
                                icon={Shield}
                                title="Role-Based Security"
                                desc="Granular permissions for Admins, Managers, and Staff."
                                delay={0.2}
                            />
                            <ImageCard
                                image={MobileAppUI}
                                title="Customer App"
                                desc="Premium booking experience."
                                delay={0.3}
                            />
                        </div>
                    </div>
                    <div className="bento-col-small">
                        <FeatureCard
                            icon={Zap}
                            title="Smart Automation"
                            desc="AI-driven routing for delivery partners and inventory alerts."
                            delay={0.4}
                        />
                        <FeatureCard
                            icon={Layers}
                            title="Inventory Tracking"
                            desc="Never run out of detergents or supplies again."
                            delay={0.5}
                        />
                        <div className="glass bento-stat-card">
                            <h3>2.5M+</h3>
                            <p>Orders Processed</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-container glass-panel">
                        <StatItem value="99.9%" label="Uptime Reliability" />
                        <div className="divider"></div>
                        <StatItem value="45min" label="Avg. Pickup Time" />
                        <div className="divider"></div>
                        <StatItem value="150+" label="Cities Supported" />
                        <div className="divider"></div>
                        <StatItem value="24/7" label="Expert Support" />
                    </div>
                </div>
            </section>

            {/* Advanced Workflow Section */}
            <section className="workflow-section">
                <div className="container relative">
                    <div className="section-header center mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="section-title-lg">Seamless Operations</h2>
                            <p className="section-desc">From pickup to delivery, automated at every step.</p>
                        </motion.div>
                    </div>

                    <div className="timeline-container">
                        {/* Thread Line */}
                        <div className="timeline-line">
                            <motion.div
                                className="timeline-progress"
                                style={{ height: y }}
                            />
                        </div>

                        {[
                            { title: "Smart Booking", desc: "Customer schedules via App/Web. Auto-slot allocation.", icon: Smartphone },
                            { title: "Logistics Dispatch", desc: "Nearest driver assigned via algorithm. Route optimized.", icon: Globe },
                            { title: "Processing & QA", desc: "Barcoded inventory tagging. Automated status updates.", icon: Layers },
                            { title: "Express Delivery", desc: "Real-time tracking. Digital proof of delivery.", icon: CheckCircle }
                        ].map((step, i) => (
                            <TimelineItem key={i} index={i} step={step} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card glass-panel">
                        <h2>Ready to modernize your laundry business?</h2>
                        <p>Join thousands of owners who trust LMS Premium.</p>
                        <button onClick={() => navigate('/login')} className="btn btn-primary btn-lg shine-effect">
                            Start Free Trial
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="font-bold text-xl">LMS Premium</span>
                        <p className="text-sm text-slate-400 mt-2">© 2026 Laundry Systems Inc.</p>
                    </div>
                    <div className="footer-links">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

const TimelineItem = ({ index, step }) => {
    const isEven = index % 2 === 0;
    return (
        <motion.div
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`timeline-item ${isEven ? 'left' : 'right'}`}
        >
            <div className="timeline-content glass">
                <div className="timeline-icon">
                    <step.icon size={24} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <div className="timeline-number">0{index + 1}</div>
            </div>
            <div className="timeline-dot"></div>
        </motion.div>
    );
};
