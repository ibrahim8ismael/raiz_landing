"use client";
import {useEffect, useRef} from 'react';
import themes from './themes.json';

function ThemeCarousel(){
  const track=useRef(null), area=useRef(null);
  const state=useRef({x:0,hover:false,drag:null,motion:null,step:229,cycle:4122});
  useEffect(()=>{
    let raf,previous=performance.now();const startupUntil=previous+1000;
    const measure=()=>{const s=state.current;const css=getComputedStyle(area.current);s.step=parseFloat(css.getPropertyValue('--card-width'))+parseFloat(css.getPropertyValue('--gap'));s.cycle=s.step*themes.length;s.x=-s.cycle-195;};
    measure();state.current.hover=area.current.matches(':hover');window.addEventListener('resize',measure);
    const frame=now=>{const s=state.current,dt=Math.min(now-previous,50);previous=now;if(now<startupUntil&&!s.drag)s.hover=area.current.matches(':hover');
      if(s.motion){let p=Math.min((now-s.motion.time)/s.motion.duration,1);s.x=s.motion.from+(s.motion.to-s.motion.from)*(1-Math.pow(1-p,4));if(p===1)s.motion=null;}
      else if(!s.hover&&!s.drag)s.x-=dt*.03;
      if(!s.drag&&!s.motion){while(s.x<=-2*s.cycle)s.x+=s.cycle;while(s.x>-s.cycle)s.x-=s.cycle;}
      track.current.style.transform=`translate3d(${s.x}px,0,0)`;raf=requestAnimationFrame(frame);
    };raf=requestAnimationFrame(frame);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',measure)};
  },[]);
  const down=e=>{if(e.button!==0)return;const s=state.current;s.motion=null;s.drag={start:e.clientX,origin:s.x,last:e.clientX,time:performance.now(),velocity:0};e.currentTarget.setPointerCapture(e.pointerId);};
  const move=e=>{const s=state.current,d=s.drag;if(!d)return;const now=performance.now();d.velocity=(e.clientX-d.last)/Math.max(now-d.time,1);d.last=e.clientX;d.time=now;s.x=d.origin+e.clientX-d.start;};
  const up=e=>{const s=state.current,d=s.drag;if(!d)return;s.drag=null;if(Math.abs(e.clientX-d.start)>3){const velocity=performance.now()-d.time<200?d.velocity:0;const projected=s.x+Math.max(-innerWidth,Math.min(innerWidth,velocity*600));s.motion={from:s.x,to:Math.round(projected/s.step)*s.step,time:performance.now(),duration:800};}const r=area.current.getBoundingClientRect();s.hover=e.clientX>=0&&e.clientX<=innerWidth&&e.clientY>=r.top&&e.clientY<=r.bottom;};
  return <div ref={area} className="carousel" role="region" aria-roledescription="carousel" aria-label="Craft document themes" onPointerEnter={()=>state.current.hover=true} onPointerLeave={()=>state.current.hover=false} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
    <div className="theme-track" ref={track}>{[0,1,2].flatMap(copy=>themes.map((theme,index)=><div className="theme" key={`${copy}-${theme.name}`} role="group" aria-roledescription="slide" aria-label={`${index+1} of ${themes.length}`} aria-hidden={copy!==1?true:undefined}><img src={`https://assets.21st.dev/42nd/studio/8148ce82e6712a532ba5924fd32aba815eef09060fa0e554631fdb9b72da38e1/assets/${theme.name}`} alt={theme.alt} draggable="false" /></div>))}</div>
  </div>
}
export default function App(){return <main><section className="customization" aria-labelledby="customization-title">
  <div className="paper-collage" aria-hidden="true"><img src="https://assets.21st.dev/42nd/studio/8148ce82e6712a532ba5924fd32aba815eef09060fa0e554631fdb9b72da38e1/assets/papers.png" alt="" draggable="false"/></div>
  <div className="section-content"><header className="section-heading"><div className="eyebrow">Customization</div><h1 id="customization-title">Make it unmistakably yours</h1><a className="learn-more" href="https://www.craft.do/customize"><span>Learn more</span><div className="glass-gradient" aria-hidden="true"/></a></header><div className="carousel-space"><ThemeCarousel/></div></div>
</section></main>}
