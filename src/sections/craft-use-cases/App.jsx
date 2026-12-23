"use client";
const useCases = [
  { label: 'Docs', icon: 'docs' },
  { label: 'Tasks', icon: 'tasks' },
  { label: 'Calendar', icon: 'calendar' },
  { label: 'Whiteboards', icon: 'whiteboards' },
  { label: 'Daily Notes', icon: 'daily-notes' },
];
export default function App() {
  return <main><section className="use-cases" aria-labelledby="use-cases-title">
    <h3 id="use-cases-title">Craft isn’t just for one thing, <br />it’s for <em>your</em> things.</h3>
    <div className="use-case-grid">{useCases.map(({label, icon}) => <div className="use-case" key={icon}>
      <img src={`https://assets.21st.dev/42nd/studio/471d568946219e0522fe084c6086da600af8a47c09e820792400c3058356d887/assets/${icon}.svg`} width="48" height="48" alt="" aria-hidden="true" /><p>{label}</p>
    </div>)}</div>
  </section></main>;
}
