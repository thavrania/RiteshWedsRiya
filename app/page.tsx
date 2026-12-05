"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MapPin, Music2, ChevronDown } from "lucide-react";

const WEDDING_DATE = new Date("2027-01-17T14:00:00+05:30");
const CONTACT_NUMBER = "8866623024";
const VENUE_MAP_URL = "https://www.google.com/maps/search/?api=1&query=The+Champasik+Regency+Pithadiya+Jetpur";

const VENUE_ADDRESS = "The Champasik Regency, Rajkot Highway, Near Pithadiya Toll Plaza, Pithadiya, Jetpur - 360370";
const DIRECTIONS_URL = "https://www.google.com/maps/search/?api=1&query=21.7979647,70.651777";
const HEART_PATH = "M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.03L12 21.35Z";

const SAT = { date: "16th January, 2027", day: "SATURDAY" };
const SUN = { date: "17th January, 2027", day: "SUNDAY" };
const EVENTS = [
  { title: "Pallav", time: "07:30 AM", ...SAT },
  { title: "Saatson Ghadi", time: "09:00 AM", ...SAT },
  { title: "Haldi Ceremony", time: "11:30 AM", ...SAT },
  { title: "Bherana Saheb Sangeet", time: "06:00 PM", ...SAT },
  { title: "Bhojan (Dinner)", time: "08:30 PM", ...SAT },
  { title: "Dikh", time: "10:00 AM", ...SUN },
  { title: "Jan Prasthan", time: "11:00 AM", ...SUN },
  { title: "Hast Melap", time: "02:00 PM", ...SUN }
];

function Timeline() {
  const lineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    function update() {
      const line = lineRef.current;
      const fill = fillRef.current;
      const lastDot = itemRefs.current[EVENTS.length - 1]?.querySelector<HTMLElement>(".timeline-dot");
      if (!line || !fill) return;
      if (lastDot && line.parentElement) {
        const parentTop = line.parentElement.getBoundingClientRect().top;
        const dotCenter = lastDot.getBoundingClientRect().top - parentTop + lastDot.offsetHeight / 2;
        line.style.bottom = `${line.parentElement.offsetHeight - dotCenter}px`;
      }
      const lr = line.getBoundingClientRect();
      fill.style.height = `${Math.min(Math.max(window.innerHeight * 0.6 - lr.top, 0), lr.height)}px`;
      itemRefs.current.forEach((item) => {
        const dot = item?.querySelector<HTMLElement>(".timeline-dot");
        if (item && dot) item.classList.toggle("reached", dot.getBoundingClientRect().top + dot.offsetHeight / 2 <= window.innerHeight * 0.6);
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className="timeline"><div className="timeline-line" ref={lineRef}><div className="timeline-line-fill" ref={fillRef} /></div>
    {EVENTS.map((event, i) => <div key={event.title} ref={(el) => { itemRefs.current[i] = el; }} className={`timeline-item ${i === EVENTS.length - 1 ? "center" : i % 2 === 0 ? "right" : "left"}`}>
      <div className="timeline-dot"><svg viewBox="0 0 24 24" width="22" height="22"><path d={HEART_PATH} fill="#fbf7ef" stroke="#b18a50" strokeWidth="1.8" strokeLinejoin="round" /></svg><svg className="heart-filled" viewBox="0 0 24 24" width="22" height="22"><path d={HEART_PATH} fill="#6e2636" /></svg></div>
      <div className="tl-card"><div className="tl-top"><h3 className="tl-title">{event.title}</h3><span className="tl-time">{event.time}</span></div><div className="tl-date-row"><span className="tl-date">{event.date}</span><span className="tl-day">{event.day}</span></div></div>
    </div>)}
  </div>;
}

const PATERNAL_FAMILY = [
  "Late Shri Sundardas Basumal Gurnani",
  "Late Shrimati Nanjaben Sundardas Gurnani",
  "Smt. Deviben & Shri Rameshbhai Gurnani",
  "Smt. Jayshriben & Gordhandas Gurnani",
  "Smt. Poonamben & Hareshbhai Gurnani",
  "Smt. Reemaben & Kishanbhai Gurnani",
  "Smt. Veenben & Himmatbhai Gurnani"
];
const MATERNAL_FAMILY = [
  "Late Shri Bhojrajbhai Lalchand Shamnani",
  "Shrimati Vidhyaben Bhojrajbhai Shamnani & Shamnani Family"
];
const WITH_LOVE = "Chandan, Gautam, Viral, Mayur, Krish, Heral, Ketan, Divi, Panth";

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
  return <div className="scratch-wrap"><div className="scratch-under"><span className="tiny-label">A LITTLE NOTE FOR YOU</span><strong>Our Forever Begins.</strong><span>17.01.27</span></div>{!revealed && <canvas ref={canvasRef} className="scratch-canvas" onPointerDown={(e) => { drawing.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }} onPointerMove={scratch} onPointerUp={() => { drawing.current = false; }} onPointerCancel={() => { drawing.current = false; }} />}</div>;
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
      <div className="petal-layer" aria-hidden="true">{petals.map((n) => <span key={n} className="petal" style={{ left: `${(n * 37) % 100}%`, animationDelay: `${(n % 9) * -2.1}s`, animationDuration: `${13 + (n % 6) * 2}s`, opacity: 0.35 + (n % 4) * 0.12 }} />)}</div><button className="music-toggle" onClick={toggleMusic} aria-label={musicOn ? "Pause wedding music" : "Play wedding music"}><Music2 size={15} /> {musicOn ? "MUSIC ON" : "MUSIC OFF"}</button><header className="topbar"><a href="#home" className="brand">R<span>&</span>R</a><nav><a href="#story">Invitation</a><a href="#events">Celebrations</a><a href="#venue">Venue</a><a href="#rsvp">RSVP</a></nav></header>
      <section className="hero section" id="home"><div className="hero-flower flower-a">✿</div><div className="hero-flower flower-b">❀</div><div className="lantern lantern-left" aria-hidden="true"><i /></div><div className="lantern lantern-right" aria-hidden="true"><i /></div><span className="eyebrow">॥ श्री गणेशाय नमः ॥</span><p className="devta">Pujya Devta Krupa · Jay Jhulelal</p><p className="blessing">With Divine Grace of Jhulelal Sai &amp; Waheguru</p><div className="hero-names"><span>Dr. Ritesh</span><em>Weds</em><span>Riya</span></div><p className="hero-date">SUNDAY <b>·</b> 17 JANUARY 2027</p><div className="scroll-cue"><span>SCROLL TO EXPLORE</span><ChevronDown size={16} /></div></section>
      <section className="section intro" id="story"><div className="section-mark">✧</div><span className="eyebrow">WITH THE BLESSINGS OF OUR PARENTS</span><h2>Two families, <i>one beautiful beginning</i></h2>
              <div className="family-grid"><div className="family-card"><span className="family-kicker">THE GROOM</span><h3>Dr. Ritesh</h3><p>Son of</p><strong>Mrs. Reemben &<br />Mr. Kishanbhai Gurnani</strong> <small className="family-note">Grand Son of Late Shri Sundardas Basumal Gurnani &amp; Late Shrimati Nanjaben Sundardas Gurnani</small> </div><div className="family-divider"><Heart size={25} /></div>
              <div className="family-card"><span className="family-kicker">THE BRIDE</span><h3>Riya</h3><p>Daughter of</p><strong>Mrs. Sonalben &<br />Mr. Kishanbhai Lalwani</strong><small className="family-note">Grand Daughter of Late Shri Trikamdas Ghanshyamdas Lalwani &amp; Late Shrimati Navaben Trikamdas Lalwani</small></div></div>
              <div className="invite-copy"><p>We are delighted to invite you to celebrate the auspicious occasion of the wedding of their grand son Dr. Ritesh with Riya. We would be honoured by your presence and blessings.</p><strong>With love, joy & gratitude</strong></div>
              <div className="family-lists"><div className="family-list"><span className="family-kicker">PATERNAL FAMILY</span>{PATERNAL_FAMILY.map((line) => <p key={line}>{line}</p>)}</div><div className="family-list"><span className="family-kicker">MATERNAL FAMILY</span>{MATERNAL_FAMILY.map((line) => <p key={line}>{line}</p>)}<span className="family-kicker with-love">WITH LOVE</span><p>{WITH_LOVE}</p></div></div>
      </section>
      
      <section className="section scratch-section"><span className="eyebrow">A SPECIAL MESSAGE</span><h2>A little surprise <i>for you</i></h2><p className="muted">Use your finger or mouse to scratch and reveal.</p><ScratchCard /></section>
      <section className="section date-section"><span className="eyebrow">SAVE THE DATE</span><div className="date-ornament">✿</div><h2>Our forever begins</h2><div className="date-large">17 <span>JANUARY</span> 2027</div><p className="weekday">SUNDAY · HAST MELAP 2:00 PM</p><Countdown /><div className="date-foot">We look forward to celebrating with you</div></section>
      <section className="section events-section" id="events"><span className="eyebrow">JOYFUL CEREMONIES</span><h2>Wedding <i>Celebrations</i></h2><p className="muted">We are looking forward to sharing these joyful moments with you.</p>
              <Timeline />
      </section>
            <section className="section venue-section" id="venue"><div className="venue-icon"><MapPin size={23} /></div><span className="eyebrow">JOIN US TO CELEBRATE</span><h2>Wedding <i>venue</i></h2><p className="muted">On Sunday, 17 January 2027</p><div className="venue-card"><a className="venue-map-art" href={VENUE_MAP_URL} target="_blank" rel="noopener noreferrer"><MapPin size={34} /><span>VIEW ON GOOGLE MAPS</span></a><div className="venue-card-bottom"><strong>The Champasik Regency</strong><span>Rajkot Highway, Near Pithadiya Toll Plaza, Pithadiya, Jetpur - 360370</span></div></div></section>
            <section className="section rsvp-section" id="rsvp"><span className="eyebrow">A CORDIAL INVITATION FROM</span><h2>Mr. Kishanbhai Sundardas <i>Gurnani</i></h2><p className="muted">Gurnani Villa, Akshar Park, Behind Utsav Hotel, Junagadh Road, Jetpur</p><p className="firms">Kanaiya Traders <b>|</b> Swami Sales <b>|</b> Kanaiya Homeopathy</p><div className="rsvp-actions"><a href={`tel:+91${CONTACT_NUMBER}`}>RSVP · CALL {CONTACT_NUMBER}</a><a href={`https://wa.me/91${CONTACT_NUMBER}?text=${encodeURIComponent("Hello, we would love to attend the wedding of Dr. Ritesh & Riya on 17 January 2027.")}`} target="_blank" rel="noopener noreferrer">RSVP ON WHATSAPP</a></div></section>
            <section className="section closing"><div className="closing-ornament">❧</div><span className="eyebrow">YOUR PRESENCE IS OUR PRECIOUS GIFT</span><h2>Your Presence, <i>Our Precious Gift.</i></h2><div className="closing-names">Dr. Ritesh <span>&</span> Riya</div><p>17 January 2027</p><Heart className="closing-heart" size={19} fill="currentColor" /><small>MADE WITH LOVE · RITESH & RIYA</small></section>
            <footer><span className="footer-quote">Your Presence, Our Precious Gift.</span><span>Dr. Ritesh ❤️ Riya | 17 January 2027</span><button onClick={() => { if (audioRef.current) audioRef.current.pause(); setMusicOn(false); setOpened(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>BACK TO COVER ↑</button></footer>
    </motion.div>}
  </AnimatePresence></main>;
}