// src/components/landingPage.jsx
import React from "react";
import "./landingPage.css";

const LandingPage = () => {
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <i className="fas fa-shield-alt"></i>
            <h1>Secure Escrow</h1>
          </div>
          <button className="btn btn-login">Login</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <img
          src="/hero-escrow 3.png"
          alt="Secure Escrow Transactions"
          className="hero-background"
        />
        <div className="hero-content">
          <h2>Secure Escrow Services for Safe Transactions</h2>
          <p>
            Protect your payments with our secure escrow platform. We hold and
            verify funds until both parties confirm transaction completion.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary hero-btn">
              Start Your First Escrow
              <i className="fas fa-arrow-right"></i>
            </button>
            <button className="btn btn-secondary hero-btn">Learn More</button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose Secure Escrow?</h2>
          <p>
            Built for secure transactions with blockchain technology and
            comprehensive transaction security.
          </p>
          <div className="feature-row">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Secure Transactions</h3>
              <p>
                Your funds are protected with bank-level security until both
                parties confirm completion.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Trusted Platform</h3>
              <p>
                Connect with verified buyers and sellers in a safe, regulated
                environment.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>Fast Processing</h3>
              <p>
                Quick setup and automated payments with streamlined workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transaction Flow & Protection */}
      <section className="transaction-flow">
        <div className="container">
          <div className="flow-protection-grid">
            <div className="flow-column">
              <div className="step-card">
                <h3 className="step-card-title">Transaction Flow</h3>
                <div className="step-item step-1">
                  <span className="step-number">1</span>
                  <span>Buyer funds the escrow account</span>
                </div>
                <div className="step-item step-2">
                  <span className="step-number">2</span>
                  <span>Seller delivers goods/services</span>
                </div>
                <div className="step-item step-3">
                  <span className="step-number">3</span>
                  <span>Funds released to seller</span>
                </div>
              </div>
            </div>
            <div className="protection-column">
              <h3>Complete Transaction Protection</h3>
              <ul className="protection-list">
                {[
                  "Buyer protection with secure fund holding",
                  "Seller guarantee of payment upon delivery",
                  "Dispute resolution system",
                  "Real-time transaction tracking",
                  "Multiple payment methods supported",
                  "Transparent fee structure"
                ].map((item, i) => (
                  <li key={i}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-4-4"></path>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container text-center">
          <h2>Ready to Secure Your Next Transaction?</h2>
          <p>
            Join thousands of users who trust Secure Escrow to keep their
            transactions safe with simple, secure platforms.
          </p>
          <button className="btn btn-primary cta-btn">
            Create Your First Escrow
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Secure Escrow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;