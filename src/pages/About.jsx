import React from "react";
import profileImg from "../images/Profile.jpg";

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
            <a href="mailto:theserfilmphoto@gmail.com" className="about-email">
              theserfilmphoto@gmail.com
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

          <div className="selected-clients">
            <h2>Selected clients</h2>
            <ul>
              <li>Archana Rao — 2024</li>
              <li>Tejas Harish — 2024</li>
              <li>Ithi official — 2023</li>
              <li>Raamz — 2023</li>
              <li>Thirty pieces — 2026</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}