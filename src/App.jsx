import React, { useState, useEffect, useRef } from 'react';
import logoImage from './assets/logo.png';
import Hero from './components/Hero/Hero';
import MasonryGallery from './components/MasonryGallery';
import Loader from './components/Loader/Loader';
import useScrollReveal from './hooks/useScrollReveal';
import './index.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav' : ''}`} style={{ padding: '0 2rem', position: 'fixed', top: 0, width: '100%', zIndex: 100, background: scrolled ? 'rgba(10, 10, 10, 0.85)' : 'transparent', backdropFilter: scrolled ? 'blur(10px)' : 'none' }}>
      <div className="navbar-container" style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" className="brand-logo-link">
          <img src={logoImage} alt="JB Photography Logo" className="brand-logo" />
        </a>
        <div className="nav-links">
          {['Home', 'Services', 'Portfolio', 'About', 'Contact'].map(link => {
            const target = link === 'Services' ? '#portfolio' : link === 'About' ? '#contact' : `#${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`;
            return (
              <a key={link} href={target} style={{ color: 'var(--on-surface-variant)', textDecoration: 'none', textTransform: 'uppercase', fontSize: 'var(--label-sm)', letterSpacing: '0.1rem', transition: 'color 0.3s' }}
                 onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                 onMouseLeave={(e) => e.target.style.color = 'var(--on-surface-variant)'}>
                {link}
              </a>
            );
          })}
        </div>
      </div>
      <ScrollProgress />
    </nav>
  );
};


const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80', title: 'Eternal Vows', category: 'Events', alt: 'Luxury cinematic wedding photography' },
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80', title: 'Soulful Noir', category: 'Portrait', alt: 'Moody high-end black and white portrait' },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=900&q=80', title: 'Editorial Vanguard', category: 'Editorial', alt: 'Fashion editorial photography' },
  { src: '/portrait.png', title: 'The Silent Muse', category: 'Portrait', alt: 'Abstract portraiture' },
  { src: '/wedding.png', title: 'Sunset Serenade', category: 'Events', alt: 'Golden hour wedding photography' },
  { src: '/hero.png', title: 'Metropolitan Light', category: 'Editorial', alt: 'Urban fashion photography' },
  { src: '/portrait.png', title: 'Nordic Horizon', category: 'Landscape', alt: 'Vast minimal landscape' },
  { src: '/wedding.png', title: 'Antique Romance', category: 'Editorial', alt: 'Vogue style wedding shoot' },
  { src: '/hero.png', title: 'Midnight Pulse', category: 'Events', alt: 'High-energy event coverage' }
];

const Services = () => {
  const [headRef, headVisible] = useScrollReveal();
  
  const services = [
    { 
      num: '01', 
      title: 'Portrait Sessions', 
      desc: 'High-end imagery crafted for the vanguard of fashion and brand identity, revealing the deep personality in every shot.' 
    },
    { 
      num: '02', 
      title: 'Wedding Narratives', 
      desc: 'Documenting the soul of your celebration through a cinematic, timeless lens that turns your legacy into art.' 
    },
    { 
      num: '03', 
      title: 'Editorial & Commercial', 
      desc: 'Breathtaking visual storytelling for luxury brands and editorial features that demand creative excellence.' 
    }
  ];

  return (
    <section id="services" style={{ padding: '8rem 2rem', background: 'var(--surface-container-low)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 
          ref={headRef}
          className={`text-display-md reveal-init reveal-up ${headVisible ? 'reveal-visible' : ''}`}
          style={{ marginBottom: '1.5rem', textAlign: 'center' }}
        >
          What I Offer
        </h2>
        <div style={{ width: '60px', height: '1px', background: 'var(--primary)', marginBottom: '6rem' }} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem', width: '100%' }}>
          {services.map((s, i) => (
            <ServiceCard key={i} index={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ num, title, desc, index }) => {
  const [ref, visible] = useScrollReveal();
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div 
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`reveal-init reveal-up ${visible ? 'reveal-visible' : ''}`}
      style={{ 
        transitionDelay: `${index * 0.15}s`, 
        padding: '3rem 2.5rem', 
        background: 'var(--surface-container-highest)', 
        position: 'relative',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease, filter 0.6s ease',
      }}
    >
      <span style={{ 
        display: 'block', 
        fontFamily: 'var(--font-display)', 
        fontSize: '4rem', 
        color: 'var(--primary)', 
        opacity: 0.3, 
        lineHeight: 1,
        marginBottom: '1.5rem'
      }}>
        {num}
      </span>
      <h3 style={{ 
        fontFamily: 'var(--font-display)', 
        color: 'var(--on-surface)', 
        fontSize: '1.5rem', 
        marginBottom: '1rem',
        fontWeight: 400
      }}>
        {title}
      </h3>
      <div style={{ width: '40px', height: '1px', background: 'var(--primary)', marginBottom: '1.5rem' }} />
      <p style={{ 
        fontFamily: 'var(--font-body)', 
        color: 'var(--on-surface-variant)', 
        fontSize: '1rem', 
        lineHeight: '1.7',
        marginBottom: '2.5rem'
      }}>
        {desc}
      </p>
      <span style={{ 
        fontFamily: 'var(--font-body)', 
        fontSize: '0.9rem', 
        color: 'var(--primary)', 
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontWeight: 500
      }}>
        Learn More &rarr;
      </span>
    </div>
  );
};

const About = () => {
  const [imgRef, imgVisible] = useScrollReveal();
  const [textRef, textVisible] = useScrollReveal();

  const stats = [
    { label: '500+ Sessions', sub: 'Completed' },
    { label: '8+ Years', sub: 'Experience' }
  ];

  return (
    <section id="about" style={{ background: 'var(--surface-container)', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '6rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div 
          ref={imgRef}
          className={`reveal-init reveal-right ${imgVisible ? 'reveal-visible' : ''}`}
          style={{ flex: '1.2', position: 'relative', minWidth: '350px' }}
        >
          <div style={{ aspectRatio: '4/5', width: '100%', overflow: 'hidden' }}>
            <img 
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=900&q=85" 
              alt="Professional Photographer" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to right, transparent 75%, var(--surface-container) 100%)',
            pointerEvents: 'none'
          }} />
        </div>

        <div 
          ref={textRef}
          className={`reveal-init reveal-left ${textVisible ? 'reveal-visible' : ''}`}
          style={{ flex: '1', minWidth: '350px' }}
        >
          <span className="text-label-sm text-primary-container" style={{ marginBottom: '1.5rem', display: 'block', letterSpacing: '0.2em' }}>THE PHILOSOPHY</span>
          <h2 className="text-display-md" style={{ marginBottom: '2rem' }}>The Pursuit of Stillness</h2>
          
          <p style={{ 
            fontFamily: 'var(--font-body)', 
            color: 'var(--on-surface-variant)', 
            fontSize: '1.05rem', 
            lineHeight: '1.8',
            marginBottom: '1.5rem'
          }}>
            My approach is rooted in the belief that the most profound beauty exists in the quietest moments. With over a decade of experience across Hyderabad and worldwide, I specialize in crafting imagery that feels less like a capture and more like a conversation.
          </p>
          
          <p style={{ 
            fontFamily: 'var(--font-body)', 
            color: 'var(--on-surface-variant)', 
            fontSize: '1.05rem', 
            lineHeight: '1.8',
            marginBottom: '4rem'
          }}>
            Every portrait is a challenge to reveal the hidden architecture of a person's character; every wedding, a narrative waiting to be told through the play of light and shadow.
          </p>

          <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  {s.label.split(' ')[0]}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {s.label.split(' ')[1]} {s.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [headRef, headVisible] = useScrollReveal();
  const reviews = [
    { text: "JB has a way of making time stand still. Every photograph feels like a piece of cinema.", author: "Eleanor Vance", type: "Editorial Campaign" },
    { text: "The attention to detail and lighting is unparalleled. Not just photos, but true art for our legacy.", author: "Julian Thorne", type: "Private Collection" },
    { text: "Exquisite professionalism from start to finish. The final gallery exceeded every expectation.", author: "Sophia Chen", type: "Wedding Narrative" }
  ];

  return (
    <section style={{ padding: '8rem 2rem', background: 'var(--surface-container)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '6rem' }}>
        <div style={{ flex: '1' }}>
          <h2 
            ref={headRef}
            className={`text-display-md reveal-init reveal-up ${headVisible ? 'reveal-visible' : ''}`}
            style={{ marginBottom: '2rem' }}
          >
            Words From The Soul
          </h2>
          <div style={{ width: '80px', height: '1px', background: 'var(--primary-container)' }}></div>
        </div>
        <div style={{ flex: '2', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {reviews.map((r, i) => (
            <div key={i} style={{ padding: '2.5rem', background: 'var(--surface-container-highest)', boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)' }}>
              <p className="display-font" style={{ fontSize: '1.5rem', fontStyle: 'italic', marginBottom: '2rem', color: 'var(--on-surface)' }}>"{r.text}"</p>
              <div>
                <strong style={{ display: 'block', fontSize: 'var(--body-md)', color: 'var(--primary)', marginBottom: '0.25rem' }}>{r.author}</strong>
                <span className="text-label-sm" style={{ color: 'var(--on-surface-variant)' }}>{r.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const Contact = () => {
  const [headRef, headVisible] = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');

  return (
    <section id="contact" style={{ padding: '8rem 2rem', background: 'var(--surface)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
        <div 
          ref={headRef}
          className={`reveal-init reveal-up ${headVisible ? 'reveal-visible' : ''}`}
          style={{ flex: '1', minWidth: '300px' }}
        >
          <h2 className="text-display-md" style={{ marginBottom: '2rem' }}>Book Your Vision</h2>
          <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginBottom: '4rem', maxWidth: '400px' }}>
            Fill in the details below and we will contact you within 24 hours to discuss your project. Crafting visual legacies through light and shadow.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <span className="text-label-sm" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--on-surface-variant)' }}>Phone</span>
              <a href="tel:9000008123" className="display-font" style={{ color: 'var(--on-surface)', textDecoration: 'none', fontSize: '1.25rem' }}>9000008123</a>
            </div>
            <div>
              <span className="text-label-sm" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--on-surface-variant)' }}>Email</span>
              <a href="mailto:bobbilli.jagan@gmail.com" className="display-font" style={{ color: 'var(--on-surface)', textDecoration: 'none', fontSize: '1.25rem' }}>bobbilli.jagan@gmail.com</a>
            </div>
            <div>
              <span className="text-label-sm" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--on-surface-variant)' }}>Instagram</span>
              <a href="https://www.instagram.com/jaganbobbili" target="_blank" rel="noreferrer" className="display-font" style={{ color: 'var(--on-surface)', textDecoration: 'none', fontSize: '1.25rem' }}>@jaganbobbili</a>
            </div>
          </div>
        </div>
        
        <div style={{ flex: '1', background: 'var(--surface-container-low)', padding: '4rem', minWidth: '300px', position: 'relative', overflow: 'hidden' }}>
          {submitted ? (
            <div style={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center', 
              alignItems: 'center', 
              textAlign: 'center',
              animation: 'formFadeIn 0.6s ease-out'
            }}>
              <style>{`@keyframes formFadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontStyle: 'italic', color: 'var(--on-surface)', marginBottom: '2rem', lineHeight: '1.5' }}>
                Thank you, {name || 'there'}. Your inquiry has been received. I'll be in touch within 24 hours.
              </p>
              <div style={{ width: '60px', height: '1px', background: 'var(--primary)', marginBottom: '2rem' }}></div>
              <button 
                onClick={() => { setSubmitted(false); setName(''); }}
                style={{ 
                  background: 'none', border: 'none', color: 'var(--primary)', 
                  fontFamily: 'var(--font-body)', textTransform: 'uppercase', 
                  letterSpacing: '0.1em', cursor: 'pointer', fontSize: '0.8rem' 
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-label-sm" style={{ color: 'var(--on-surface-variant)' }}>Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ background: 'var(--surface-container-lowest)', border: 'none', borderBottom: '1px solid var(--outline-variant)', padding: '1rem', color: 'var(--on-surface)', fontFamily: 'var(--font-body)', fontSize: '1rem', outline: 'none' }} 
                  onFocus={(e) => e.target.style.borderBottomColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderBottomColor = 'var(--outline-variant)'} 
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-label-sm" style={{ color: 'var(--on-surface-variant)' }}>Email</label>
                <input type="email" style={{ background: 'var(--surface-container-lowest)', border: 'none', borderBottom: '1px solid var(--outline-variant)', padding: '1rem', color: 'var(--on-surface)', fontFamily: 'var(--font-body)', fontSize: '1rem', outline: 'none' }} 
                       onFocus={(e) => e.target.style.borderBottomColor = 'var(--primary)'}
                       onBlur={(e) => e.target.style.borderBottomColor = 'var(--outline-variant)'}/>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="text-label-sm" style={{ color: 'var(--on-surface-variant)' }}>Message</label>
                <textarea rows="4" style={{ background: 'var(--surface-container-lowest)', border: 'none', borderBottom: '1px solid var(--outline-variant)', padding: '1rem', color: 'var(--on-surface)', fontFamily: 'var(--font-body)', fontSize: '1rem', outline: 'none', resize: 'none' }}
                          onFocus={(e) => e.target.style.borderBottomColor = 'var(--primary)'}
                          onBlur={(e) => e.target.style.borderBottomColor = 'var(--outline-variant)'}></textarea>
              </div>
              <button type="button" className="btn-primary" style={{ marginTop: '1rem' }} onClick={() => setSubmitted(true)}>Submit Inquiry</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const ScrollProgress = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setWidth((window.scrollY / scrollHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: `${width}%`,
      height: '3px',
      background: 'linear-gradient(90deg, var(--primary) 0%, #d4af37 100%)',
      boxShadow: '0 2px 10px rgba(242, 202, 80, 0.5)',
      zIndex: 101,
      transition: 'width 0.2s cubic-bezier(0.1, 0.5, 0.5, 1)'
    }} />
  );
};

const Footer = () => {
  return (
    <footer style={{ padding: '6rem 2rem', borderTop: '1px solid var(--surface-container-high)', textAlign: 'center' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <p className="text-label-sm" style={{ color: 'var(--on-surface-variant)', letterSpacing: '0.2em' }}>
          © 2024 JAGAN BOBBILI PHOTOGRAPHY · CRAFTING VISUAL LEGACIES
        </p>
      </div>
    </footer>
  );
};

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [isDown, setIsDown] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };
    const handleMouseDown = () => setIsDown(true);
    const handleMouseUp = () => setIsDown(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    let animationId;
    const animateRing = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringPos.current.x}px`;
        ringRef.current.style.top = `${ringPos.current.y}px`;
        ringRef.current.style.transform = `translate(-50%, -50%) scale(${isDown ? 0.7 : 1})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(-50%, -50%) scale(${isDown ? 0.5 : 1})`;
      }
      animationId = requestAnimationFrame(animateRing);
    };
    animationId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animationId);
    };
  }, [isDown]);

  return (
    <>
      <div ref={dotRef} style={{
        position: 'fixed', top: 0, left: 0, width: '8px', height: '8px',
        backgroundColor: 'var(--primary)', borderRadius: '50%', pointerEvents: 'none',
        zIndex: 9999, transform: 'translate(-50%, -50%)', transition: 'transform 0.15s ease'
      }} />
      <div ref={ringRef} style={{
        position: 'fixed', top: 0, left: 0, width: '32px', height: '32px',
        border: '1.5px solid var(--primary)', borderRadius: '50%', pointerEvents: 'none',
        zIndex: 9998, transform: 'translate(-50%, -50%)', transition: 'transform 0.2s ease'
      }} />
    </>
  );
};

function App() {
  return (
    <>
      <CustomCursor />
      <Loader />
      <Navbar />
      <Hero />
      <Services />
      <MasonryGallery />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
