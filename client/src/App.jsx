import React, { useState } from 'react';
import { Search, MapPin, Hammer, Zap, Droplets, Wind, Star } from 'lucide-react';

const App = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const services = [
        { title: 'Generator Repair', icon: <Zap className="icon" />, color: '#FACC15' },
        { title: 'Plumbing', icon: <Droplets className="icon" />, color: '#3B82F6' },
        { title: 'Electrical', icon: <Zap className="icon" />, color: '#F97316' },
        { title: 'AC Repair', icon: <Wind className="icon" />, color: '#06B6D4' },
    ];

    return (
        <div className="app-container">
            <header className="header">
                <div className="logo">
                    <img src="/logo.png" alt="FixIt NG" className="logo-img" style={{ height: '40px' }} />
                    <span>FixIt</span> NG
                </div>
                <nav className="nav">
                    <a href="#services">Services</a>
                    <a href="#about">About</a>
                    <button className="btn-primary">Join as Worker</button>
                </nav>
            </header>

            <main>
                <section className="hero">
                    <div className="hero-content">
                        <h1>Find trusted technicians <span>near you.</span></h1>
                        <p>Reliable plumbers, electricians, and repair experts in Lagos.</p>

                        <div className="search-box">
                            <div className="input-group">
                                <Search className="search-icon" size={20} />
                                <input
                                    type="text"
                                    placeholder="What service do you need?"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="input-group">
                                <MapPin className="pin-icon" size={20} />
                                <input type="text" placeholder="Lagos, Nigeria" readOnly />
                            </div>
                            <button className="search-btn">Search</button>
                        </div>
                    </div>
                </section>

                <section id="services" className="services-section">
                    <h2>Popular Services</h2>
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <div key={index} className="service-card" style={{ '--accent-color': service.color }}>
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="featured-workers">
                    <div className="section-header">
                        <h2>Top Rated Workers in Yaba</h2>
                        <a href="/all">View all</a>
                    </div>
                    <div className="workers-grid">
                        <div className="worker-card">
                            <div className="worker-info">
                                <div className="worker-meta">
                                    <h3>Musa Abubakar</h3>
                                    <p>Generator Specialist</p>
                                    <div className="rating">
                                        <Star size={14} fill="#FACC15" color="#FACC15" />
                                        <span>4.9 (42 reviews)</span>
                                    </div>
                                </div>
                                <div className="worker-location">
                                    <MapPin size={14} />
                                    <span>Surulere, Lagos</span>
                                </div>
                            </div>
                            <button className="btn-outline">Hire Musa</button>
                        </div>

                        <div className="worker-card">
                            <div className="worker-info">
                                <div className="worker-meta">
                                    <h3>Emeka Okafor</h3>
                                    <p>Master Plumber</p>
                                    <div className="rating">
                                        <Star size={14} fill="#FACC15" color="#FACC15" />
                                        <span>4.8 (28 reviews)</span>
                                    </div>
                                </div>
                                <div className="worker-location">
                                    <MapPin size={14} />
                                    <span>Yaba, Lagos</span>
                                </div>
                            </div>
                            <button className="btn-outline">Hire Emeka</button>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <p>&copy; 2026 FixIt NG Nigeria. Built for the community.</p>
            </footer>
        </div>
    );
};

export default App;
