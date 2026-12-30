import React from 'react';
export default function WelcomeSection() {
  return (
    <section className="welcome-row">
      <div>
        <div className="eyebrow">
          <span className="eyebrow-line" /> YOUR CREATIVE WORKSPACE
        </div>
        <h1>Make something <span>good.</span></h1>
        <p className="welcome-copy">
          A fresh space for your ideas to become real. Write a little code and see where it takes you.
        </p>
      </div>
      <div className="date-chip">
        <span className="date-icon">✳</span>
        <span>YOUR NEXT IDEA STARTS HERE</span>
      </div>
    </section>
  );
}
