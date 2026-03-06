import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const JobRequestForm = () => {
    const [formData, setFormData] = useState({
        description: '',
        location: '',
        phoneNumber: '',
        serviceType: 'Generator Repair'
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                setSubmitted(true);
                setFormData({ description: '', location: '', phoneNumber: '', serviceType: 'Generator Repair' });
            }
        } catch (err) {
            console.error('Error submitting job:', err);
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="success-message">
                <CheckCircle size={48} color="#10B981" />
                <h3>Request Sent!</h3>
                <p>Workers in your area have been notified. Expect a call soon.</p>
                <button className="btn-primary" onClick={() => setSubmitted(false)}>Post Another</button>
            </div>
        );
    }

    return (
        <section id="post-job" className="job-form-section">
            <div className="form-container">
                <h2>Describe your problem</h2>
                <p>We'll connect you with the best technicians nearby.</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>What do you need help with?</label>
                        <select
                            value={formData.serviceType}
                            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        >
                            <option>Generator Repair</option>
                            <option>Plumbing</option>
                            <option>Electrical</option>
                            <option>AC Repair</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            placeholder="E.g. My generator is making a loud noise and won't start..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Your Area</label>
                            <input
                                type="text"
                                placeholder="E.g. Yaba, Lagos"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                placeholder="080..."
                                value={formData.phoneNumber}
                                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-submit" disabled={loading}>
                        {loading ? 'Sending...' : 'Post Job Request'}
                        <Send size={18} />
                    </button>
                </form>
            </div>
        </section>
    );
};

export default JobRequestForm;
