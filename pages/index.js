import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';

// ─── Spiderman Web SVG ───────────────────────────────────────
const WebCorner = ({ style }) => (
  <svg viewBox="0 0 200 200" style={{ width: 200, height: 200, ...style }} fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="0" y1="0" x2="200" y2="200" stroke="white" strokeWidth="0.5" />
    <line x1="100" y1="0" x2="0" y2="200" stroke="white" strokeWidth="0.5" />
    <line x1="0" y1="100" x2="200" y2="0" stroke="white" strokeWidth="0.5" />
    <circle cx="0" cy="0" r="60" stroke="white" strokeWidth="0.5" fill="none" />
    <circle cx="0" cy="0" r="120" stroke="white" strokeWidth="0.5" fill="none" />
    <circle cx="0" cy="0" r="180" stroke="white" strokeWidth="0.5" fill="none" />
  </svg>
);

// ─── Particle Background ─────────────────────────────────────
const Particles = () => {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 12}s`,
    duration: `${10 + Math.random() * 15}s`,
    size: `${2 + Math.random() * 4}px`,
    color: i % 3 === 0 ? '#E23636' : i % 3 === 1 ? '#FFD700' : '#FF6B9D',
  }));

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </>
  );
};

// ─── GIF Component ───────────────────────────────────────────
const GifCard = ({ src, alt, style }) => (
  <div className="gif-card reveal" style={style}>
    <img src={src} alt={alt} loading="lazy" />
  </div>
);

// ─── Section Wrapper ─────────────────────────────────────────
const Section = ({ children, className = '', id }) => (
  <section id={id} className={`section ${className}`}>
    {children}
  </section>
);

// ─── Reveal Hook ─────────────────────────────────────────────
const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

// ─── Main Page ───────────────────────────────────────────────
export default function Home() {
  const [progress, setProgress] = useState(0);
  const [confettiTriggered, setConfettiTriggered] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  useReveal();

  // Progress bar
  useEffect(() => {
    const handleScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress((window.scrollY / total) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Confetti
  const fireConfetti = async () => {
    setConfettiTriggered(true);
    const confetti = (await import('canvas-confetti')).default;
    const colors = ['#E23636', '#FFD700', '#FF6B9D', '#FFFFFF', '#1B2A4A'];

    // Left side burst
    confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0, y: 0.6 }, colors });
    setTimeout(() => {
      // Right side burst
      confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1, y: 0.6 }, colors });
    }, 300);
    setTimeout(() => {
      // Center burst
      confetti({ particleCount: 120, spread: 100, origin: { x: 0.5, y: 0.4 }, colors, startVelocity: 50 });
    }, 600);

    setTimeout(() => setConfettiTriggered(false), 4000);
  };

  const handleTitleClick = () => {
    const c = clickCount + 1;
    setClickCount(c);
    if (c >= 5) setShowSecret(true);
  };

  return (
    <>
      <Head>
        <title>Hey Tahura 🕷️ — A message from your friendly neighbourhood Spiderman</title>
        <meta name="description" content="A personal message for Tahura from Spiderman himself" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🕷️</text></svg>" />
      </Head>

      {/* Progress bar */}
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* Background */}
      <div className="web-bg" />
      <Particles />

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">🕷️ SPIDEY SAYS</div>
        <div className="navbar-tagline">A message for someone very special</div>
      </nav>

      {/* ── HERO ─────────────────────────────── */}
      <Section id="hero" className="hero">
        <WebCorner style={{ position: 'absolute', top: 60, left: 0, opacity: 0.07 }} />
        <WebCorner style={{ position: 'absolute', bottom: 0, right: 0, opacity: 0.07, transform: 'rotate(180deg)' }} />

        <div className="hero-badge">🕷️ &nbsp; CLASSIFIED MESSAGE &nbsp; 🕷️</div>

        <h1 className="hero-title" onClick={handleTitleClick} style={{ cursor: 'pointer' }}>
          HEY,<br />TAHURA.
        </h1>

        {showSecret && (
          <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            background: 'rgba(10,10,18,0.95)', border: '2px solid #E23636',
            borderRadius: 20, padding: '32px 40px', zIndex: 999, textAlign: 'center',
            maxWidth: 400, width: '90%'
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🕷️</div>
            <p style={{ fontFamily: 'Bangers, cursive', fontSize: 28, color: '#E23636', letterSpacing: 2 }}>SECRET UNLOCKED</p>
            <p style={{ marginTop: 12, color: '#F5F0E8', fontSize: 15 }}>
              You clicked 5 times. That curiosity? That persistence? That's what makes you extraordinary, Tahura. 🌟
            </p>
            <button onClick={() => { setShowSecret(false); setClickCount(0); }} style={{
              marginTop: 20, background: '#E23636', color: '#fff', border: 'none',
              borderRadius: 999, padding: '10px 24px', fontWeight: 800, cursor: 'pointer', fontFamily: 'Nunito, sans-serif', fontSize: 14
            }}>Close 🕸️</button>
          </div>
        )}

        <p className="hero-subtitle">
          You've got <span>a visitor from Queens, New York.</span> <br />
          Don't worry — I left the spandex at home. Well… mostly.
        </p>

        <GifCard
          src="https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif"
          alt="Friendly neighbourhood Spiderman smiling"
        />

        <div className="humour-aside reveal" style={{ maxWidth: 420, margin: '24px auto 0' }}>
          <span>🕷️</span>
          <span>Yes, I really shot a web to get your attention. Yes, it worked. Yes, I'm very proud of myself.</span>
        </div>

        <div className="scroll-hint">scroll</div>
      </Section>

      {/* ── WHY I'M HERE ─────────────────────────── */}
      <Section id="why">
        <div className="two-col">
          <div className="reveal">
            <p className="msg-card-label">🕷️ TRANSMISSION FROM SPIDERMAN</p>
            <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(36px,6vw,64px)' }}>
              Why I'm<br /><span style={{ color: 'var(--spider-red)' }}>Here</span>
            </h2>
            <div className="msg-card-body">
              <p>
                So I heard you broke up with someone who really cares about you.
                And the reason? You thought you weren't <strong>"perfect enough"</strong> for them.
              </p>
              <br />
              <p>
                Tahura, I've fought Thanos, Doc Ock, and the Green Goblin —
                but <span className="red">nothing has made me facepalm harder</span> than reading that.
              </p>
            </div>
            <div className="humour-aside" style={{ marginTop: 20 }}>
              <span>😅</span>
              <span>Even my spider-senses are going off right now. And they only do that for real danger... or bad decisions.</span>
            </div>
          </div>

          <GifCard
            src="https://media.giphy.com/media/Ra1bmpxpsppNC/giphy.gif"
            alt="Spiderman facepalm"
            style={{ marginTop: 0 }}
          />
        </div>
      </Section>

      <div className="divider" />

      {/* ── YOU ARE ENOUGH ─────────────────────── */}
      <Section id="enough">
        <p className="section-eyebrow reveal">THE TRUTH ✨</p>
        <h2 className="section-title reveal">
          You Are <span style={{ color: 'var(--web-gold)' }}>More</span> Than Enough
        </h2>

        <div className="big-quote reveal" style={{ marginBottom: 48 }}>
          "The bravest thing you did today was wake up and keep going. That alone makes you extraordinary."
        </div>

        <div className="web-line" style={{ maxWidth: 500, width: '100%' }} />

        <p className="section-eyebrow reveal" style={{ marginTop: 48 }}>THINGS THAT MAKE TAHURA INCREDIBLE</p>

        <div className="traits-grid">
          {[
            { emoji: '🔥', title: 'Resilient AF', desc: "You've been through storms that would break most people. You're still standing." },
            { emoji: '💫', title: 'Uniquely Wired', desc: "That brain of yours? It doesn't need fixing. It needs celebrating." },
            { emoji: '🌊', title: 'Deeply Feeling', desc: 'Feeling everything so intensely? That\'s not weakness. That\'s a superpower.' },
            { emoji: '🎨', title: 'Beautifully Complex', desc: "You're not 'too much.' You're exactly enough for the right things." },
            { emoji: '🕊️', title: 'Genuinely Kind', desc: "Even in your toughest battles, you still care. That's rare and beautiful." },
            { emoji: '⚡', title: 'Still Fighting', desc: "Every day you keep going is a victory worth celebrating. All of them." },
          ].map((t, i) => (
            <div key={i} className="trait-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="trait-emoji">{t.emoji}</span>
              <div className="trait-title">{t.title}</div>
              <div className="trait-desc">{t.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── NO CHANGE NEEDED ─────────────────────── */}
      <Section id="nochange">
        <div className="two-col">
          <GifCard
            src="https://media.giphy.com/media/l0HlQXlQ3nHyLMvte/giphy.gif"
            alt="Perfect just as you are"
            style={{ marginTop: 0 }}
          />

          <div className="msg-card reveal">
            <p className="msg-card-label">🕷️ THIS IS IMPORTANT</p>
            <h2 className="msg-card-title">
              Don't Change a <span className="highlight">Single Thing</span>
            </h2>
            <div className="msg-card-body">
              <p>
                Nobody — and I mean <strong>nobody</strong> — worth having in your life
                would ever want you to <span className="pink">edit yourself</span> to fit their idea of perfection.
              </p>
              <br />
              <p>
                Real love — the kind that actually lasts — looks at your <strong>sharp edges,
                your quiet battles, your weird 3am thoughts</strong> and says:
                <span className="gold"> "Yeah. This one. Exactly as they are."</span>
              </p>
              <br />
              <p>
                You being <span className="red">authentically, imperfectly, wonderfully YOU</span> is
                not the problem. It was never the problem.
              </p>
            </div>
            <div className="stars" style={{ justifyContent: 'flex-start', marginTop: 20 }}>
              {'⭐'.repeat(5)}
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              Tahura's Rating: Certified Unrepeatable Human™
            </p>
          </div>
        </div>
      </Section>

      <div className="divider" />

      {/* ── MENTAL HEALTH ─────────────────────── */}
      <Section id="mentalhealth" className="mh-section">
        <p className="section-eyebrow reveal">🕸️ REAL TALK</p>
        <h2 className="section-title reveal">
          You're <span style={{ color: 'var(--warm-pink)' }}>Not Alone</span><br />In This Fight
        </h2>
        <p className="reveal" style={{ color: 'var(--text-muted)', fontSize: 16, maxWidth: 540, textAlign: 'center', marginBottom: 40, lineHeight: 1.7 }}>
          Whatever you're battling right now — the anxiety, the heavy days,
          the moments where your mind turns against you — know this:
          <strong style={{ color: 'var(--soft-white)' }}> fighting those battles silently is the most courageous thing a person can do.</strong>
        </p>

        <div className="mh-items">
          {[
            {
              icon: '🧠', title: 'Your Mind Is Working Hard',
              text: "Mental health battles are real battles. They don't show up on X-rays, but they're exhausting. You're not making it up and you're not weak for struggling."
            },
            {
              icon: '🕷️', title: 'Even Spidermen Need Help Sometimes',
              text: "I had MJ. I had Aunt May. I had a whole city rooting for me. You deserve your people too. Reaching out is strength, not failure."
            },
            {
              icon: '🌒', title: 'Dark Days Aren\'t Forever',
              text: "The dark chapters don't define the book. Some of history's most incredible people fought the same battles you're fighting — and wrote stories that changed the world."
            },
            {
              icon: '💌', title: 'Talking Helps. Always.',
              text: "Whether it's a friend, a therapist, a helpline, or even yelling into a journal at 2am — letting it out matters. You don't have to carry this alone."
            },
            {
              icon: '🌱', title: 'Healing Isn\'t Linear',
              text: "Two steps forward, one step back is still progress. You're not failing when you have bad days. You're human, and you're healing — even when it doesn't feel like it."
            },
          ].map((item, i) => (
            <div key={i} className="mh-item reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="mh-icon">{item.icon}</div>
              <div className="mh-text">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="gif-card reveal" style={{ maxWidth: 360, marginTop: 48 }}>
          <img src="https://media.giphy.com/media/xUOxf7XfmpxuSode1O/giphy.gif" alt="You got this" loading="lazy" />
        </div>
      </Section>

      <div className="divider" />

      {/* ── THE MESSAGE ─────────────────────── */}
      <Section id="message">
        <p className="section-eyebrow reveal">💌 FROM THE HEART</p>
        <h2 className="section-title reveal">
          A Message <span style={{ color: 'var(--web-gold)' }}>Without Expectations</span>
        </h2>

        <div className="msg-card reveal" style={{ maxWidth: 720 }}>
          <p className="msg-card-label">🕷️ SPIDERMAN TO TAHURA</p>
          <div className="msg-card-body" style={{ fontSize: 17 }}>
            <p>
              I'm not here to ask for anything. Not love. Not a second chance. Not even a reply.
            </p>
            <br />
            <p>
              I know you're fighting something really hard right now.
              And I know that when you're in the middle of that battle,
              everything feels heavier — including relationships.
              <strong> That's okay.</strong>
            </p>
            <br />
            <p>
              All I want — genuinely, truly, with zero hidden agenda —
              is to see you <span className="gold">do better. Be better. Feel better.</span>
            </p>
            <br />
            <p>
              I want you to wake up one day and feel <span className="pink">light</span>.
              I want you to look in the mirror and see what everyone around you
              sees — someone worth knowing, worth loving, worth <strong>all of it</strong>.
            </p>
            <br />
            <p>
              And wherever you are in the world, whoever you're becoming —
              <span className="red"> I'm rooting for you.</span> Loudly. Genuinely.
              From a safe distance, with absolutely no strings attached. 🕷️
            </p>
            <br />
            <p>
              You don't owe me your love. You don't owe me your time.
              You don't owe me anything at all.
            </p>
            <br />
            <p>
              <strong>Just owe yourself a good life. That's the only debt that matters here.</strong>
            </p>
          </div>
        </div>

        <div className="humour-aside reveal" style={{ maxWidth: 560, margin: '24px auto 0' }}>
          <span>😂</span>
          <span>
            (Spiderman legal disclaimer: This message contains 0% manipulation, 0% pity-traps,
            and 100% genuine good wishes. Side effects may include: feeling slightly warm,
            rolling your eyes, and eventually believing you deserve good things.)
          </span>
        </div>
      </Section>

      <div className="divider" />

      {/* ── DO BETTER ─────────────────────── */}
      <Section id="dobetter">
        <div className="two-col">
          <div className="reveal">
            <p className="msg-card-label">🕸️ THE MISSION</p>
            <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(36px, 5vw, 60px)' }}>
              Go Do<br /><span style={{ color: 'var(--spider-red)' }}>Great</span><br />Things
            </h2>
            <div className="msg-card-body">
              <p>
                That brain that overthinks everything? Direct it at something that lights you up.
                That heart that feels too deeply? Pour it into things and people that deserve it.
              </p>
              <br />
              <p>
                <span className="gold">Learn something new.</span> Take care of your body like it's
                a home you actually want to live in. Find one small joy every day —
                even if it's just really good chai.
              </p>
              <br />
              <p>
                Build the life that <strong>you deserve</strong>, Tahura.
                Not the life you think you're allowed to have.
                <span className="pink"> The one you actually want.</span>
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <GifCard
              src="https://media.giphy.com/media/26BRuo6sLetdllPAQ/giphy.gif"
              alt="Go be amazing"
              style={{ marginTop: 0 }}
            />
            <div className="humour-aside reveal">
              <span>🕷️</span>
              <span>Great power, great responsibility. But first — great self-care. Spiderman approves this message.</span>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FINAL SIGN OFF ─────────────────────── */}
      <Section id="final" className="final-section">
        <WebCorner style={{ position: 'absolute', top: 0, right: 0, opacity: 0.08, transform: 'rotate(90deg)' }} />

        <p className="section-eyebrow reveal">🕷️ SIGNING OFF</p>
        <h2 className="section-title reveal" style={{ color: 'var(--soft-white)' }}>
          You Matter,<br /><span style={{ color: 'var(--spider-red)' }}>Tahura.</span><br />
          <span style={{ color: 'var(--web-gold)', fontSize: '0.7em' }}>Always have. Always will.</span>
        </h2>

        <div className="big-quote reveal" style={{ margin: '32px auto 48px' }}>
          "Whatever you're fighting, you're not fighting it alone. Someone in a red and blue suit is cheering you on."
        </div>

        <div className="gif-card reveal" style={{ maxWidth: 320, marginBottom: 32 }}>
          <img src="https://media.giphy.com/media/11WPtR1LYbRMEM/giphy.gif" alt="Spiderman waves goodbye" loading="lazy" />
        </div>

        <button className="confetti-btn reveal" onClick={fireConfetti} disabled={confettiTriggered}>
          {confettiTriggered ? '🎊 Yaaay Tahura! 🎊' : '🎉 Click for a little celebration'}
        </button>

        <p className="reveal" style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 12 }}>
          (you deserve celebrations, even on ordinary days)
        </p>

        <div className="spidey-sig reveal">
          <div style={{ fontSize: 56, marginBottom: 8 }}>🕷️</div>
          <div className="spidey-name">— Your Friendly Neighbourhood Spiderman</div>
          <div className="spidey-note">
            Queens, New York · Protecting smiles since forever · Rooting for Tahura since always
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 32, color: 'var(--text-muted)', fontSize: 13 }}>
            <span>❤️ No expectations</span>
            <span>🌟 All good wishes</span>
            <span>🕸️ 100% genuine</span>
          </div>
        </div>

      </Section>
    </>
  );
}
