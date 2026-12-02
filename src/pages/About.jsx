import React from "react";
import profileImg from "../images/Profile.avif";

export default function About() {
  return (
    <main className="about-page">
      <div className="about-container">
        {/* Left: portrait */}
        <div className="about-photo">
          <img src={profileImg} alt="Prakash Bathula" />
        </div>

        {/* Right: bio */}
        <div className="about-text">
          <h1>Prakash Bathula</h1>
          <p className="about-tagline">
            Fashion, Documentary &amp; Wedding Photographer — India / London
          </p>

          <p>
            My practice is rooted in film photography, with a focus on timeless
            visual storytelling and understanding emotion.
          </p>

          <div className="about-contact">
            <a href="mailto:theserwedding@gmail.com" className="about-email">
              theserwedding@gmail.com
            </a>
            <a
              href="https://www.instagram.com/theserphoto"
              className="about-email"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram — @theserphoto
            </a>
            <a href="tel:+4407352222152" className="about-email">
              +44 07352 222152
            </a>
          </div>

          {/* Newsletter */}
          <div className="newsletter">
            <h2>Subscribe to my newsletter</h2>
            <form
              className="newsletter-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-btn">
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}