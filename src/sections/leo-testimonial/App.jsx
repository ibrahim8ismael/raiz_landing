"use client";
const testimonial = {
  quote: 'Craft is way more functional than Apple or Google Notes while being much easier to use than Notion.',
  author: 'Leo',
  portrait: 'https://assets.21st.dev/42nd/studio/16b98e809fa9cceb8aa2ef66eb0c363207637e00020789074b430d461ed3ea38/assets/leo.png',
};

export default function App() {
  return (
    <main>
      <section className="testimonial" aria-label="Leo testimonial">
        <div className="testimonial-row">
          <div className="author">
            <div className="portrait">
              <img src={testimonial.portrait} alt={`${testimonial.author} avatar`} width="56" height="56" draggable="false" />
            </div>
            <p>{testimonial.author}</p>
            <div className="divider" aria-hidden="true" />
          </div>
          <blockquote><span className="opening">“</span>{'\u202f'}{testimonial.quote}<span>”</span></blockquote>
        </div>
      </section>
    </main>
  );
}
