"use client";
/** An editable, responsive reconstruction of Craft's Tom testimonial. */
export function TomTestimonial({ name = 'Tom', quote = 'Publishing directly from Craft just feels natural — it’s where I write, so it makes sense to share from there too.', portrait = 'https://assets.21st.dev/42nd/studio/0649b2cd3ddd5dcb5dd8b4b5297ab4423a2e7a9a9b6e783e0307f0fa4662bbe1/assets/tom-small.png' }) {
  return (
    <section className="testimonial" aria-label={`${name} testimonial`}>
      <div className="testimonial-row">
        <div className="author">
          <div className="portrait"><img src={portrait} alt={`${name} avatar`} width="56" height="56" draggable="false" /></div>
          <p>{name}</p>
          <div className="divider" aria-hidden="true" />
        </div>
        <blockquote><span className="opening">“</span>{'\u202f'}{quote}<span>”</span></blockquote>
      </div>
    </section>
  );
}

export default function App() {
  return <main><TomTestimonial /></main>;
}
