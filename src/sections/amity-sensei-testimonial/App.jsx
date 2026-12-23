"use client";
export default function App() {
  return (
    <main>
      <section className="testimonial" aria-label="Amity Sensei testimonial">
        <div className="testimonial-layout">
          <div className="attribution">
            <div className="avatar">
              <img src="https://assets.21st.dev/42nd/studio/452ae7d91dceb518102be9d80021c8df2abac319840e315335ffdf436924eef2/assets/amity-avatar.webp" alt="Amity Sensei avatar" width="56" height="56" draggable="false" />
            </div>
            <p>Amity Sensei</p>
            <div className="divider" aria-hidden="true" />
          </div>
          <blockquote><span className="opening-quote">“</span> I can make my notes not only functional but visually pleasing — which really motivates me to stay organized.<span>”</span></blockquote>
        </div>
      </section>
    </main>
  );
}
