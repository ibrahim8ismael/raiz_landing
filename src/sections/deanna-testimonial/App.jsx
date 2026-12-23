"use client";
const testimonial = {
  author: 'Deanna',
  initial: 'D',
  quote: 'Craft is the one tool you need for everything — effortless organization, smooth navigation, and a workspace that adapts to your needs.',
};

export default function App() {
  return (
    <main>
      <section className="testimonial" aria-label="Deanna testimonial">
        <div className="testimonial-layout">
          <div className="author">
            <div className="avatar" aria-hidden="true"><p>{testimonial.initial}</p></div>
            <p className="author-name">{testimonial.author}</p>
            <div className="divider" aria-hidden="true" />
          </div>
          <blockquote>
            <span className="opening-quote">“</span>{'\u202f'}{testimonial.quote}<span>”</span>
          </blockquote>
        </div>
      </section>
    </main>
  );
}
