"use client";
const applePath = 'M10.267 3.00781C9.67816 3.71973 8.69379 4.24707 7.91156 4.24707C7.81488 4.24707 7.72699 4.22949 7.67426 4.2207C7.66547 4.17676 7.6391 4.04492 7.6391 3.9043C7.6391 3.00781 8.09613 2.11133 8.59711 1.54883C9.22113 0.810547 10.2758 0.265625 11.1547 0.230469C11.1723 0.327148 11.1811 0.450195 11.1811 0.573242C11.1811 1.46973 10.8032 2.35742 10.267 3.00781ZM10.8823 4.43164C11.3745 4.43164 13.1586 4.48438 14.3276 6.16309C14.2221 6.24219 12.4555 7.24414 12.4555 9.47656C12.4555 12.0518 14.7055 12.9746 14.7758 12.9922C14.767 13.0537 14.4155 14.2402 13.5893 15.4619C12.8422 16.5254 12.06 17.6064 10.8823 17.6064C9.69574 17.6064 9.38812 16.9121 8.03461 16.9121C6.69867 16.9121 6.22406 17.624 5.15179 17.624C4.06195 17.624 3.30609 16.6309 2.44476 15.418C1.43402 13.9854 0.625427 11.7617 0.625427 9.65234C0.625427 6.27734 2.82269 4.48438 4.99359 4.48438C6.13617 4.48438 7.08539 5.23145 7.81488 5.23145C8.50043 5.23145 9.57269 4.43164 10.8823 4.43164Z';

export function GetStarted() {
  return <section className="get-started" aria-labelledby="get-started-title">
    <div className="paper" aria-hidden="true" />
    <img className="brush" src="https://assets.21st.dev/42nd/studio/1b38db3ae5d9134d2959d1673ea397cae63122d758854780bab74745c3290ba6/assets/brush.webp" alt="" draggable="false" aria-hidden="true" />
    <div className="copy">
      <h2 id="get-started-title">Let’s get started</h2>
      <p>Start for free. No credit card required.</p>
    </div>
    <div className="actions">
      <a className="button web" href="https://docs.craft.do/?ref=msite"><span>Continue on web</span><div className="glass-gradient" aria-hidden="true" /></a>
      <a className="button app-store" href="https://apps.apple.com/us/app/craft-docs/id1487937127" target="_blank" rel="noopener noreferrer"><span>Download on the <svg viewBox="0 0 15 18" aria-hidden="true"><path d={applePath} fill="currentColor" /></svg> App Store</span></a>
    </div>
  </section>;
}

export default function App() { return <main><GetStarted /></main>; }
