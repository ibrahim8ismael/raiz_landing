"use client";
import React, {useRef, useEffect} from 'react';

const people = [
 ['Ana','Producer and Photographer','Shoot plans, scripts, timelines, wardrobe notes','AnaBackground.c048196a.png','Ana.9e19ce9a.png'],
 ['Gagan','Product Manager','Notes, tasks, travel plans, blog drafts','GaganBackground.a86dffe4.png','Gagan.0b34f0dd.png'],
 ['Amity','Creator and Educator','Lessons, scripts, projects, daily sparks','AmityBackground.24a97e2b.png','Amity.b95275af.png'],
 ['Aaron','Writer and Podcaster','Show notes, book outlines, daily tasks','AaronWriterBackground.db8ed086.png','AaronWriter.c1157736.png'],
 ['Seoyoung','Creator','Creative ideas, plans, projects, scripts','SeoyoungBackgroundWithImage.2dc9f8ef.png'],
 ['Gian','Site Manager','Work reports, project boards, personal wiki','GianBackground.bd769816.png','GianSiteManager.5441fa47.png'],
 ['Stephen','Dog dad and dream chaser','List of goals, progress tracker','StephenBackground.95ea0100.png','StephenDogDad.11e02d38.png'],
 ['Aaron','Student','Course notes, project outlines, daily tasks','AaronStudentBackground.b6d6593f.png','AaronStudent.630b4b10.png'],
 ['Tom','Podcaster and newsletter writer','Meeting notes, social media posts','TomBackground.edb4083b.png','TomPodcaster.c1a5beed.png']
];

export default function App(){
 const track = useRef(null), viewport = useRef(null);
 const motion = useRef({offset:36,hover:false,down:false,velocity:0,lastX:0,lastTime:0,frame:0});
 useEffect(()=>{
  let raf;let previous=performance.now();
  const tick=now=>{
   const m=motion.current,dt=Math.min(now-previous,40);previous=now;
   const step=window.innerWidth<768?248:300,cycle=step*people.length;
   if(!m.down){
    if(Math.abs(m.velocity)>.025){m.offset+=m.velocity*dt;m.velocity*=Math.exp(-dt/420);}
    else if(!m.hover)m.offset-=39*dt/1000;
   }
   m.offset=((m.offset%cycle)+cycle)%cycle;
   track.current.style.transform=`translate3d(${m.offset-cycle}px,0,0)`;
   raf=requestAnimationFrame(tick);
  };
  raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
 },[]);
 function start(e){if(e.button!==0)return;const m=motion.current;m.down=true;m.velocity=0;m.lastX=e.clientX;m.lastTime=performance.now();viewport.current.setPointerCapture(e.pointerId);}
 function move(e){const m=motion.current;if(!m.down)return;const now=performance.now(),dx=e.clientX-m.lastX,dt=now-m.lastTime;m.offset+=dx;if(dt>0)m.velocity=m.velocity*.35+dx/dt*.65;m.lastX=e.clientX;m.lastTime=now;}
 function end(e){const m=motion.current;if(!m.down)return;m.down=false;if(performance.now()-m.lastTime>100)m.velocity=0;if(viewport.current.hasPointerCapture(e.pointerId))viewport.current.releasePointerCapture(e.pointerId);const b=viewport.current.getBoundingClientRect();m.hover=e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom;}
 return <main><section className="people-section" aria-labelledby="people-title">
  <h2 id="people-title">How people use Craft</h2>
  <div className="carousel-space"><div className="carousel" ref={viewport} onPointerEnter={()=>{motion.current.hover=true;}} onPointerLeave={()=>{motion.current.hover=false;}} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
   <div className="track" ref={track}>{[...people,...people,...people].map(([name,role,quote,bg,portrait],i)=><article className="person" key={i} aria-hidden={i<9||i>=18?true:undefined}>
    <div className="portrait"><img draggable="false" src={'https://assets.21st.dev/42nd/studio/488ae995dd7c516a77ff3a3d3243c1e51eb5861496d35f094f0c2f1bdbe26807/assets/rendered/'+bg} alt={name}/>{portrait&&<img draggable="false" className="cutout" src={'https://assets.21st.dev/42nd/studio/488ae995dd7c516a77ff3a3d3243c1e51eb5861496d35f094f0c2f1bdbe26807/assets/rendered/'+portrait} alt=""/>}</div>
    <div className="caption"><p className="name">{name}, {role}</p><p className="quote">{quote}</p></div>
   </article>)}</div>
  </div></div>
 </section></main>;
}
