import { useEffect, useRef, useState } from 'react';
import { animate, createTimeline, utils } from 'animejs';
import CircuitCanvas from './CircuitCanvas';
import Countdown from './Countdown';
import useScrollReveal from './useScrollReveal';
import './index.css';

/* ───── Nav ───── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="nav" style={scrolled ? { background: 'rgba(3,5,15,0.98)' } : {}}>
      <div className="nav-logo">EMBRIX<span>'26</span></div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#tracks">Tracks</a></li>
        <li><a href="#platforms">Platforms</a></li>
        <li><a href="#highlights">Highlights</a></li>
        <li><a href="#register" className="nav-cta">Register</a></li>
      </ul>
    </nav>
  );
}

/* ───── Hero ───── */
function Hero() {
  const titleRef = useRef(null);
  const badgeRef = useRef(null);
  const subtitleRef = useRef(null);
  const prizeRef = useRef(null);
  const ctaRef = useRef(null);
  const metaRef = useRef(null);

  useEffect(() => {
    const tl = createTimeline({ ease: 'outCubic' });
    tl
      .add(badgeRef.current, { opacity: [0, 1], translateY: [-15, 0], duration: 600 })
      .add(titleRef.current, { opacity: [0, 1], translateY: [40, 0], duration: 1600 }, '-=200')
      .add(subtitleRef.current, { opacity: [0, 1], translateY: [20, 0], duration: 600 }, '-=400')
      .add(prizeRef.current, { opacity: [0, 1], scale: [0.8, 1], duration: 700 }, '-=300')
      .add(ctaRef.current.children, { opacity: [0, 1], translateY: [20, 0], duration: 500, delay: utils.stagger(120) }, '-=200')
      .add(metaRef.current.children, { opacity: [0, 1], translateY: [10, 0], duration: 400, delay: utils.stagger(80) }, '-=200');
  }, []);

  return (
    <section className="hero" id="hero">
      <div ref={badgeRef} style={{ opacity: 0 }}>
        <span className="hero-badge">🏆 Grand Finale · National Level</span>
      </div>
      <p className="hero-organizer" style={{ marginBottom: '0.5rem' }}>
        Bannari Amman Institute of Technology &nbsp;×&nbsp; C-DAC &nbsp;×&nbsp; VEGA Processor
      </p>
      <h1 ref={titleRef} className="hero-title glitch" data-text="EMBRIX" style={{ opacity: 0 }}>
        EMBR<span className="highlight">I</span>X
      </h1>
      <div className="hero-title-year">'26</div>
      <p ref={subtitleRef} className="hero-subtitle" style={{ opacity: 0 }}>
        48 Hours · National Level · Hardware Hackathon
        <br />Sep 11 &amp; 12, 2026 · BIT Auditorium, Sathyamangalam
      </p>
      <div ref={prizeRef} style={{ opacity: 0, textAlign: 'center' }}>
        <div className="hero-prize">₹1,00,000</div>
        <div className="hero-prize-label">Total Prize Pool</div>
      </div>
      <div ref={ctaRef} className="hero-cta-group">
        <a id="hero-register-btn" href="#register" className="btn-primary">Register Now</a>
        <a id="hero-tracks-btn" href="#tracks" className="btn-secondary">View Tracks</a>
      </div>
      <div ref={metaRef} className="hero-meta">
        <div className="hero-meta-item"><span className="icon">📅</span> Sep 11–12, 2026</div>
        <div className="hero-meta-item"><span className="icon">⏱</span> 48 Hours</div>
        <div className="hero-meta-item"><span className="icon">👥</span> 3–4 Members/Team</div>
        <div className="hero-meta-item"><span className="icon">📍</span> BIT Auditorium</div>
      </div>
    </section>
  );
}

/* ───── Stats Bar ───── */
function StatsBar() {
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true;
        const els = ref.current.querySelectorAll('.stat-number');
        const targets = [
          { el: els[0], end: 48, suffix: 'Hrs', decimals: 0 },
          { el: els[1], end: 1, suffix: 'L+', decimals: 0, prefix: '₹' },
          { el: els[2], end: 4, prefix: '3-', suffix: '', decimals: 0 },
          { el: els[3], end: 2, suffix: '', decimals: 0 },
        ];
        targets.forEach(({ el, end, suffix = '', prefix = '', decimals }) => {
          const t = { val: 0 };
          animate(t, {
            val: end,
            duration: 1800,
            ease: 'outExpo',
            onUpdate: () => {
              el.textContent = `${prefix}${t.val.toFixed(decimals)}${suffix}`;
            },
          });
        });
      }
    }, { threshold: 0.3 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="stats-bar" ref={ref}>
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-number">48Hrs</div>
          <div className="stat-label">Duration</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">₹1L+</div>
          <div className="stat-label">Prize Pool</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">3-4</div>
          <div className="stat-label">Members / Team</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">2</div>
          <div className="stat-label">Hardware Tracks</div>
        </div>
      </div>
    </div>
  );
}

/* ───── About ───── */
function About() {
  return (
    <section className="section" id="about">
      <div className="section-header reveal">
        <div className="section-tag">// About</div>
        <h2 className="section-title">What is EMBRIX '26?</h2>
        <div className="divider" />
      </div>
      <div className="about-grid">
        <div className="about-text reveal" data-delay="100">
          <p>
            <strong>EMBRIX '26</strong> is a 48-Hour National-Level Hardware Hackathon conducted by
            Bannari Amman Institute of Technology (BITSATHY), organized by the{' '}
            <strong>Industry Exploration and Collaboration Cell (IECC)</strong>, in collaboration
            with <strong>C-DAC Thiruvananthapuram</strong> to promote indigenous technology and
            deep-tech development.
          </p>
          <p>
            More than just a competition, EMBRIX is a launchpad for innovators to transform bold
            ideas into working prototypes — focused on <strong>hardware innovation</strong>,
            embedded systems, Edge AI, and indigenous technology using the{' '}
            <strong>VEGA Development Board</strong>.
          </p>
          <div className="feature-list">
            <div className="feature-item">Hardware Innovation &amp; Embedded Systems</div>
            <div className="feature-item">Edge AI &amp; Indigenous RISC-V Technology</div>
            <div className="feature-item">Hardware-First Development Approach</div>
            <div className="feature-item">Working Prototypes &amp; Product-Ready Solutions</div>
            <div className="feature-item">Mentorship from Industry &amp; Academic Experts</div>
          </div>
        </div>
        <div className="about-visual reveal" data-delay="200" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div 
            className="board-container"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '380px',
              borderRadius: '16px',
              padding: '1.25rem',
              background: 'linear-gradient(145deg, rgba(30,58,95,0.3), rgba(3,5,15,0.6))',
              border: '1px solid rgba(0,180,255,0.2)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 0 20px rgba(0,180,255,0.1)',
              transform: 'perspective(1000px) rotateY(-8deg) rotateX(5deg)',
              transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(-10px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'perspective(1000px) rotateY(-8deg) rotateX(5deg)';
            }}
          >
            <img 
              src="/vega-board.png" 
              alt="VEGA Development Board" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                display: 'block',
                borderRadius: '8px',
                mixBlendMode: 'lighten',
                filter: 'brightness(1.15) contrast(1.15)',
              }} 
            />
            {/* Tech accents */}
            <div style={{ position: 'absolute', top: '-1px', left: '10%', width: '15%', height: '2px', background: '#00b4ff', boxShadow: '0 0 10px #00b4ff' }} />
            <div style={{ position: 'absolute', bottom: '-1px', right: '10%', width: '15%', height: '2px', background: '#e63946', boxShadow: '0 0 10px #e63946' }} />
            <div style={{ position: 'absolute', top: '10%', right: '-1px', width: '2px', height: '15%', background: '#00b4ff', boxShadow: '0 0 10px #00b4ff' }} />
            <div style={{ position: 'absolute', bottom: '10%', left: '-1px', width: '2px', height: '15%', background: '#e63946', boxShadow: '0 0 10px #e63946' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───── Tracks ───── */
function Tracks() {
  return (
    <section className="section" id="tracks" style={{ background: 'rgba(8,13,31,0.5)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', maxWidth: '100%', padding: '5rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-header reveal">
          <div className="section-tag">// Tracks</div>
          <h2 className="section-title">2 Tracks. Pick Your Lane.</h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: '1rem' }}>
            Pick the lane that matches your build — embedded systems, processors, or electronic design workflows.
          </p>
        </div>
        <div className="tracks-grid">
          <div className="track-card red reveal" data-delay="100">
            {/* Banner Header */}
            <div style={{ position: 'relative', width: '100%', height: '220px', overflow: 'hidden' }}>
              <img className="track-header-img" src="/hardware-track.png" alt="Hardware Track" style={{ 
                width: '100%', height: '100%', objectFit: 'cover',
                transition: 'transform 0.5s ease'
              }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,22,40,0.9) 0%, rgba(5,8,20,0.9) 10%, transparent 60%)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top right, rgba(230,57,70,0.1), transparent 50%)' }} />
            </div>
            
            <div className="track-content" style={{ padding: '0 2.5rem 3rem', position: 'relative', zIndex: 10 }}>
              <div className="track-number" style={{ marginTop: '-1.5rem', color: 'var(--color-red)', position: 'relative', zIndex: 10 }}>// Track 01</div>
              <div className="track-title" style={{ marginTop: '1rem' }}>Hardware Innovation Track</div>
            <p className="track-desc">
              Build innovative hardware products using indigenous processor platforms. Design, prototype,
              and validate real-world solutions across IoT, robotics, automation, healthcare, and smart technologies.
            </p>
            <ul className="track-points">
              <li>Build on VEGA ARIES V2 or IoT Development Board</li>
              <li>IoT, Robotics, Automation &amp; Healthcare domains</li>
              <li>High-performance edge AI applications</li>
              <li>Compute-intensive tasks: vision, NLP, inference</li>
            </ul>
            </div>
          </div>
          <div className="track-card blue reveal" data-delay="200">
            {/* Banner Header */}
            <div style={{ position: 'relative', width: '100%', height: '220px', overflow: 'hidden' }}>
              <img className="track-header-img" src="/edge-ai-track.png" alt="Edge AI Track" style={{ 
                width: '100%', height: '100%', objectFit: 'cover',
                transition: 'transform 0.5s ease'
              }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,22,40,0.9) 0%, rgba(5,8,20,0.9) 10%, transparent 60%)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top right, rgba(0,180,255,0.1), transparent 50%)' }} />
            </div>

            <div className="track-content" style={{ padding: '0 2.5rem 3rem', position: 'relative', zIndex: 10 }}>
              <div className="track-number" style={{ marginTop: '-1.5rem', color: 'var(--color-blue)', position: 'relative', zIndex: 10 }}>// Track 02</div>
              <div className="track-title" style={{ marginTop: '1rem' }}>Edge AI &amp; TinyML Challenge</div>
            <p className="track-desc">
              Develop intelligent embedded systems powered by Edge AI and TinyML. Build low-latency,
              on-device AI solutions for vision, sensors, predictive maintenance, robotics, and smart applications.
            </p>
            <ul className="track-points">
              <li>TinyML, computer vision, sensor intelligence</li>
              <li>Predictive analytics on the edge</li>
              <li>Low-power, connectivity &amp; real-time data processing</li>
              <li>Smart sensors, wearables &amp; edge devices</li>
            </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───── Platforms ───── */
function Platforms() {
  return (
    <section className="section" id="platforms">
      <div className="section-header reveal">
        <div className="section-tag">// Platforms</div>
        <h2 className="section-title">Indigenous VEGA Platforms</h2>
        <div className="divider" />
        <p className="section-subtitle" style={{ marginTop: '1rem' }}>
          Participants will build on India's indigenous RISC-V VEGA development boards — purpose-built for
          hardware innovation.
        </p>
      </div>
      <div className="platforms-grid">
        <div className="platform-card reveal" data-delay="100">
          <div className="platform-name">VEGA ARIES V2</div>
          <div className="platform-sub">Development Board</div>
          <ul className="platform-features">
            <li>High-performance edge AI applications</li>
            <li>Optimized for compute-intensive tasks like computer vision, NLP, and advanced inference</li>
            <li>Ideal for AI/ML, robotics, automation &amp; smart systems</li>
          </ul>
        </div>
        <div className="platform-card reveal" data-delay="200">
          <div className="platform-name">VEGA ARIES IoT</div>
          <div className="platform-sub">Development Board</div>
          <ul className="platform-features">
            <li>Low-power TinyML &amp; IoT applications</li>
            <li>Sensor interfacing, connectivity &amp; real-time data processing</li>
            <li>Ideal for IoT, smart sensors, wearables &amp; edge devices</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───── Why Join ───── */
function WhyJoin() {
  const reasons = [
    { icon: '⚙️', title: 'Indigenous Tech', desc: 'Work with VEGA Processor Platform — India\'s own RISC-V chip.' },
    { icon: '💡', title: 'Real Problems', desc: 'Solve real-world challenges and build innovative solutions.' },
    { icon: '🛠️', title: 'Hands-on Hardware', desc: 'Get hands-on experience with VEGA development boards.' },
    { icon: '🎓', title: 'Expert Mentorship', desc: 'Guidance from industry and academic experts throughout.' },
    { icon: '🏆', title: 'Exciting Prizes', desc: 'Win from a total prize pool of ₹1,00,000 + recognition.' },
    { icon: '🚀', title: 'Build for India', desc: 'Innovate for the future with indigenous technology.' },
  ];

  return (
    <section className="section" id="why" style={{ background: 'rgba(8,13,31,0.5)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', maxWidth: '100%', padding: '5rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="section-header reveal">
          <div className="section-tag">// Why Join</div>
          <h2 className="section-title">Why Join EMBRIX '26?</h2>
          <div className="divider" />
        </div>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div key={i} className="why-card reveal" data-delay={i * 80}>
              <span className="why-icon">{r.icon}</span>
              <div className="why-title">{r.title}</div>
              <div className="why-desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── Highlights ───── */
function Highlights() {
  return (
    <section className="section" id="highlights">
      <div className="section-header reveal">
        <div className="section-tag">// Info</div>
        <h2 className="section-title">Event Highlights</h2>
        <div className="divider" />
      </div>
      <div className="highlights-grid">
        <div className="info-card reveal" data-delay="100">
          <div className="info-card-title">📋 Event Highlights</div>
          <ul className="info-list">
            <li>Team size: 3 to 4 members per team</li>
            <li>Open to all engineering students across India</li>
            <li>Bring your ideas, laptops &amp; enthusiasm</li>
            <li>Certificates for all participants</li>
            <li>Top teams win exciting prizes!</li>
            <li>Mentorship from industry &amp; academic experts</li>
          </ul>
        </div>
        <div className="info-card reveal" data-delay="200">
          <div className="info-card-title" style={{ color: 'var(--color-blue)' }}>📊 Key Info</div>
          <div className="key-info-grid">
            <div className="key-info-item">
              <div className="key-info-label">Duration</div>
              <div className="key-info-value">48 Hours</div>
            </div>
            <div className="key-info-item">
              <div className="key-info-label">Participants</div>
              <div className="key-info-value">250+ Expected</div>
            </div>
            <div className="key-info-item">
              <div className="key-info-label">Visitors</div>
              <div className="key-info-value">1000+ Expected</div>
            </div>
            <div className="key-info-item">
              <div className="key-info-label">Prize Pool</div>
              <div className="key-info-value">₹1,00,000</div>
            </div>
            <div className="key-info-item" style={{ gridColumn: 'span 2' }}>
              <div className="key-info-label">Venue</div>
              <div className="key-info-value" style={{ fontSize: '0.85rem' }}>BIT Auditorium, BITSATHY, Sathyamangalam</div>
            </div>
            <div className="key-info-item" style={{ gridColumn: 'span 2' }}>
              <div className="key-info-label">Date</div>
              <div className="key-info-value">Sep 11 &amp; 12, 2026</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───── Sponsors ───── */
function Sponsors() {
  return (
    <section className="section" id="sponsors" style={{ padding: '6rem 2rem', background: 'var(--color-bg)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h2 className="reveal sponsors-heading">
          Organised by &amp; In Collaboration with
        </h2>
        
        <div className="reveal sponsors-main-row" data-delay="100">
          {/* BIT Logo */}
          <div className="sponsor-card">
            <img src="/real-bit-logo.png" alt="Bannari Amman Institute of Technology" className="sponsor-logo-img" />
          </div>

          {/* CDAC Logo */}
          <div className="sponsor-card">
            <img src="/real-cdac-logo.png" alt="C-DAC" className="sponsor-logo-img" />
          </div>
        </div>

        <div className="reveal sponsors-sub-row" data-delay="200">
          <span className="sponsor-tag">
            <strong>V</strong>EGA Processor
          </span>
          <span className="sponsor-tag outline">
            IECC · ECE Dept
          </span>
        </div>
      </div>
    </section>
  );
}

/* ───── Register ───── */
function Register() {
  return (
    <section className="register-section" id="register">
      <div className="register-card reveal">
        <div className="section-tag" style={{ marginBottom: '1rem' }}>// Register</div>
        <h2 className="register-title">Ready to Build?</h2>
        <p className="register-desc">
          IDEATE. BUILD. TEST. SHOWCASE. IMPACT.<br />
          Join 250+ innovators at EMBRIX '26 and build the future of indigenous hardware.
          Registration is open to all engineering students.
        </p>
        <a
          id="main-register-btn"
          href="https://www.bitsathy.ac.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ display: 'inline-block', textDecoration: 'none' }}
        >
          Register at bitsathy.ac.in
        </a>
        <div className="contact-row">
          <a href="mailto:smarthorizon@newhorizonindia.edu" className="contact-item">
            <span>✉</span> smarthorizon@newhorizonindia.edu
          </a>
          <a href="https://www.bitsathy.ac.in" target="_blank" rel="noopener noreferrer" className="contact-item">
            <span>🌐</span> www.bitsathy.ac.in
          </a>
          <span className="contact-item">
            <span>📍</span> Sathyamangalam, Erode, Tamil Nadu
          </span>
        </div>
      </div>
    </section>
  );
}

/* ───── Footer ───── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-text">
        EMBRIX <span>'26</span> · Bannari Amman Institute of Technology · Department of ECE &amp; IECC · Powered by{' '}
        <span>VEGA</span> &amp; <span>C-DAC</span>
      </div>
    </footer>
  );
}

/* ───── App ───── */
export default function App() {
  useScrollReveal();

  return (
    <>
      <CircuitCanvas />
      <div className="scanlines" />
      <div className="app-wrapper">
        <Nav />
        <Hero />
        <Countdown />
        <StatsBar />
        <About />
        <Tracks />
        <Platforms />
        <WhyJoin />
        <Highlights />
        <Sponsors />
        <Register />
        <Footer />
      </div>
    </>
  );
}
