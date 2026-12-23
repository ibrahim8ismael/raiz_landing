"use client";
const communities = [
  { name: 'r/craftdocs', description: 'Discuss, share, and explore', href: 'https://www.reddit.com/r/CraftDocs', theme: 'reddit', newTab: true },
  { name: 'Slack', description: 'Get the inside track on new features', href: 'https://craft.do/community', theme: 'slack' },
  { name: '@craftdocsapp', description: 'Stay up to date on our latest releases', href: 'https://x.com/craftdocsapp', theme: 'twitter' },
  { name: '@craftdocs', description: 'Tips, tutorials, and feature deep dives', href: 'https://www.youtube.com/@CraftDocs', theme: 'youtube' },
];
export default function App() {
  return <main className="section-frame">
    <section className="community-section" aria-labelledby="community-title">
      <header className="section-heading">
        <h2 id="community-title">Stay in the loop</h2>
        <p>Join the community and learn how other people get the most out of Craft.</p>
      </header>
      <div className="card-stage">
        <div className="cloud cloud-top" aria-hidden="true"><img src="https://assets.21st.dev/42nd/studio/b2e85dd40926ff9515f33b7763b546978f6586ddf73f8ed73ba0864b14afd66f/assets/cloud.png" alt="" /></div>
        <div className="community-grid">
          {communities.map((community, i) => <a key={community.theme} href={community.href} target={community.newTab ? '_blank' : undefined} rel={community.newTab ? 'noreferrer' : undefined} draggable="false">
            <article className={`community-card ${community.theme}`}>
              <div className="paper" aria-hidden="true" />
              <div className="social-icon"><img src={`https://assets.21st.dev/42nd/studio/b2e85dd40926ff9515f33b7763b546978f6586ddf73f8ed73ba0864b14afd66f/assets/icon-${i}.svg`} alt="" draggable="false" /></div>
              <div className="card-copy"><h4>{community.name}</h4><p>{community.description}</p></div>
            </article>
          </a>)}
        </div>
        <div className="cloud cloud-bottom" aria-hidden="true"><img src="https://assets.21st.dev/42nd/studio/b2e85dd40926ff9515f33b7763b546978f6586ddf73f8ed73ba0864b14afd66f/assets/cloud.png" alt="" /></div>
      </div>
    </section>
  </main>;
}
