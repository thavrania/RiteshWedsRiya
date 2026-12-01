"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MapPin, CalendarDays, Music2, ChevronDown } from "lucide-react";

const WEDDING_DATE = new Date("2027-01-17T00:00:00+05:30");

function Countdown() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const distance = Math.max(0, WEDDING_DATE.getTime() - now.getTime());
  const units = [
    ["Days", Math.floor(distance / 86400000)],
    ["Hours", Math.floor((distance % 86400000) / 3600000)],
    ["Minutes", Math.floor((distance % 3600000) / 60000)],
    ["Seconds", Math.floor((distance % 60000) / 1000)]
  ] as const;
  return <div className="countdown">{units.map(([label, value]) => <div className="time-box" key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}</div>;
}

function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#d6b477");
    gradient.addColorStop(0.5, "#f1dfb9");
    gradient.addColorStop(1, "#b98c4d");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "rgba(95, 57, 27, .75)";
    ctx.font = "600 15px Georgia";
    ctx.textAlign = "center";
    ctx.fillText("✧  SCRATCH TO REVEAL  ✧", rect.width / 2, rect.height / 2 + 5);
  }, []);
  function scratch(e: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !drawing.current) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(e.clientX - rect.left, e.clientY - rect.top, 23, 0, Math.PI * 2);
    ctx.fill();
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 4) if (pixels[i] < 20) transparent++;
    if (transparent / (pixels.length / 4) > 0.34) setRevealed(true);
  }
  return <div className="scratch-wrap"><div className="scratch-under"><span className="tiny-label">A LITTLE NOTE FOR YOU</span><strong>Your presence is our greatest gift.</strong><span>We can’t wait to celebrate together!</span></div>{!revealed && <canvas ref={canvasRef} className="scratch-canvas" onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }} onPointerMove={scratch} onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }} />}</div>;
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const petals = Array.from({ length: 18 }, (_, i) => i);
  async function openInvitation() {
    setOpened(true);
    const audio = audioRef.current;
    if (audio) {
      try { await audio.play(); setMusicOn(true); } catch { setMusicOn(false); }
    }
  }
  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try { await audio.play(); setMusicOn(true); } catch { setMusicOn(false); }
    } else { audio.pause(); setMusicOn(false); }
  }
  return <main><audio ref={audioRef} src="/music/wedding-shehnai.mp3" loop preload="none" /><div className="ambient ambient-one" /><div className="ambient ambient-two" /><AnimatePresence mode="wait">
    {!opened ? <motion.section className="cover" key="cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: .7 }}>
      <div className="cover-frame"><div className="ornament">❧</div><span className="eyebrow">A WEDDING INVITATION</span><div className="ganesh">॥ श्री गणेशाय नमः ॥</div>
        <div className="envelope" role="button" tabIndex={0} onClick={openInvitation} onKeyDown={(e) => e.key === "Enter" && openInvitation()}><div className="envelope-back" /><div className="envelope-front" /><div className="envelope-flap" /><div className="wax-seal"><Heart size={22} fill="currentColor" /></div></div>
        <h1 className="cover-names">Ritesh <i>&</i> Riya</h1><p className="cover-date">17 · 01 · 2027</p><button className="open-button" onClick={openInvitation}>OPEN YOUR INVITATION <ChevronDown size={15} /></button><div className="ornament bottom">❧</div>
      </div></motion.section> : <motion.div key="invitation" className="invitation" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
      <div className="petal-layer" aria-hidden="true">{petals.map((n) => <span key={n} className="petal" style={{ left: `${(n * 37) % 100}%`, animationDelay: `${(n % 9) * -2.1}s`, animationDuration: `${13 + (n % 6) * 2}s`, opacity: 0.35 + (n % 4) * 0.12 }} />)}</div><button className="music-toggle" onClick={toggleMusic} aria-label={musicOn ? "Pause wedding music" : "Play wedding music"}><Music2 size={15} /> {musicOn ? "MUSIC ON" : "MUSIC OFF"}</button><header className="topbar"><a href="#home" className="brand">R<span>&</span>R</a><nav><a href="#story">Invitation</a><a href="#events">Celebrations</a><a href="#venue">Venue</a></nav></header>
      <section className="hero section" id="home"><div className="hero-flower flower-a">✿</div><div className="hero-flower flower-b">❀</div><span className="eyebrow">॥ श्री गणेशाय नमः ॥</span><p className="blessing">With the blessings of our beloved families</p><div className="hero-names"><span>Dr Ritesh</span><em>Weds</em><span>Riya</span></div><p className="hero-date">SUNDAY <b>·</b> 17 JANUARY 2027</p><div className="scroll-cue"><span>SCROLL TO EXPLORE</span><ChevronDown size={16} /></div></section>
      <section className="section intro" id="story"><div className="section-mark">✧</div><span className="eyebrow">WITH THE BLESSINGS OF OUR PARENTS</span><h2>Two families, <i>one beautiful beginning</i></h2>
        <div className="family-grid"><div className="family-card"><span className="family-kicker">THE GROOM</span><h3>Dr Ritesh</h3><p>Son of</p><strong>Mrs. Reemaben &<br />Kishanbhai Sundardas Gurnani</strong></div><div className="family-divider"><Heart size={25} /></div><div className="family-card"><span className="family-kicker">THE BRIDE</span><h3>Riya</h3><p>Daughter of</p><strong>Mrs. Sonalben &<br />Kishanbhai Trikamdas Lalwani</strong></div></div>
        <div className="invite-copy"><p>Two hearts, two families, and a lifetime of togetherness begin with a promise. We would be honoured by your presence as we celebrate this special day and seek your blessings for the journey ahead.</p><strong>With love, joy & gratitude</strong></div>
      </section>
      <section className="section date-section"><span className="eyebrow">SAVE THE DATE</span><div className="date-ornament">✿</div><h2>Our forever begins</h2><div className="date-large">17 <span>JANUARY</span> 2027</div><p className="weekday">SUNDAY</p><Countdown /><div className="date-foot">We look forward to celebrating with you</div></section>
      <section className="section scratch-section"><span className="eyebrow">A SPECIAL MESSAGE</span><h2>A little surprise <i>for you</i></h2><p className="muted">Use your finger or mouse to scratch and reveal.</p><ScratchCard /></section>
      <section className="section events-section" id="events"><span className="eyebrow">CELEBRATE WITH US</span><h2>Wedding <i>celebrations</i></h2><p className="muted">We are looking forward to sharing these joyful moments with you.</p>
        <div className="event-placeholder"><div className="event-icon"><Music2 size={22} /></div><span className="family-kicker">EVENT SCHEDULE</span><h3>Details coming soon</h3><p>Function names, timings and individual celebration details will be added here once finalized.</p><div className="event-date"><CalendarDays size={16} /> 17 January 2027</div></div>
      </section>
      <section className="section venue-section" id="venue"><div className="venue-icon"><MapPin size={23} /></div><span className="eyebrow">JOIN US TO CELEBRATE</span><h2>Wedding <i>venue</i></h2><p className="muted">The venue and location details will be shared soon.</p><div className="venue-card"><div className="venue-map-art"><MapPin size={34} /><span>LOCATION TO BE ANNOUNCED</span></div><div className="venue-card-bottom"><strong>Wedding Venue</strong><span>Details coming soon</span></div></div></section>
      <section className="section closing"><div className="closing-ornament">❧</div><span className="eyebrow">YOUR PRESENCE IS OUR PRESENT</span><h2>Join us as we begin <i>our forever</i></h2><div className="closing-names">Dr Ritesh <span>&</span> Riya</div><p>17 January 2027</p><Heart className="closing-heart" size={19} fill="currentColor" /><small>MADE WITH LOVE · RITESH & RIYA</small></section>
      <footer><span>Dr Ritesh & Riya</span><span>17 · 01 · 2027</span><button onClick={() => { if (audioRef.current) audioRef.current.pause(); setMusicOn(false); setOpened(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>BACK TO COVER ↑</button></footer>
    </motion.div>}
  </AnimatePresence></main>;
}