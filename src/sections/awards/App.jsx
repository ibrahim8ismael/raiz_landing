"use client";
import React from 'react';

// The award entries are ordinary editable content, as on the source page.
const awards = [
  { image: 'appstore', title: 'App Store Award', description: 'Mac App of the Year' },
  { image: 'apple', title: 'Apple Design Awards', description: 'Finalist' },
  { image: 'webby', title: 'Webby', description: 'Awarded three times in various categories' },
  { image: 'german', title: 'German Design Award', description: 'Excellent Communications Design Interactive UX' },
];

export default function App() {
  return (
    <main>
      <section className="awards" aria-label="Awards">
        <div className="awards-grid">
          {awards.map(award => (
            <div className="award" key={award.image}>
              <img className="award-icon" src={`https://assets.21st.dev/42nd/studio/1940cb93c116b6bcf23b456611e49e6f2b764561123266788db88ae12a39642e/assets/${award.image}.png`} srcSet={`https://assets.21st.dev/42nd/studio/1940cb93c116b6bcf23b456611e49e6f2b764561123266788db88ae12a39642e/assets/${award.image}.png 96w`} sizes="74px" alt={award.title} width="780" height="717" draggable={false} />
              <div className="award-copy">
                <div className="award-title">{award.title}</div>
                <div className="award-description">{award.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
