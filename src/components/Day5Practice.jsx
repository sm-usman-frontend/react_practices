

import { useState } from "react";

function Day5Practice() {
  // Counter state
  const [count, setCount] = useState(0);

  // Controlled inputs state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Form output
  const [submittedData, setSubmittedData] = useState(null);

  // Counter handlers
  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => prev - 1);
  const handleReset = () => setCount(0);

  // Form input handler
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Form submit
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <section className="practice-card">
      <h2>Day 5 Practice</h2>

      <p className="practice-description">
        State with useState, event handling, and controlled inputs.
      </p>

      {/* Counter App */}
      <div className="practice-box counter-section">
        <h3>Counter App</h3>
        <p className="section-subtitle">Use the buttons to change the count value</p>

        <div className="counter-wrapper">
          <div className="counter-display">
            <span className="counter-value">{count}</span>
          </div>

          <div className="counter-controls">
            <button
              className="counter-btn counter-btn--danger"
              onClick={handleDecrement}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>

            <button className="counter-btn counter-btn--secondary" onClick={handleReset}>
              Reset
            </button>

            <button
              className="counter-btn counter-btn--success"
              onClick={handleIncrement}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Controlled Form */}
      <div className="practice-box form-section">
        <h3>Contact Form</h3>
        <p className="section-subtitle">Fill in the details below (controlled inputs)</p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Usman Qureshi"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="usman@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit Form
          </button>
        </form>

        {submittedData && (
          <div className="form-result">
            <h4>Submitted Data</h4>
            <div className="result-grid">
              <div className="result-item">
                <span className="result-label">Name</span>
                <span className="result-value">{submittedData.name}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Email</span>
                <span className="result-value">{submittedData.email}</span>
              </div>
              <div className="result-item result-item--full">
                <span className="result-label">Message</span>
                <span className="result-value">{submittedData.message}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Day5Practice;