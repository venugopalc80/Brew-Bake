import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Instagram, MapPin, Phone, Clock3, Sparkles } from 'lucide-react';
import './styles.css';

const menu = [
  { title: 'Coffee', text: 'Espresso, silky lattes, cappuccinos & iced favourites', icon: '☕' },
  { title: 'Matcha', text: 'Bright, creamy matcha made for slow mornings', icon: '🍵' },
  { title: 'Açai + Smoothies', text: 'Colourful bowls and blends packed with flavour', icon: '🫐' },
  { title: 'Bakes + Cakes', text: 'Freshly baked treats for everyday moments and celebrations', icon: '🍰' },
];

const breadCards = [
  ['🇫🇷', 'France', 'Buttery, flaky classics'],
  ['🇮🇹', 'Italy', 'Golden, sweet indulgence'],
  ['🇩🇪', 'Germany', 'Hearty, rustic favourites'],
  ['🇬🇧', 'Britain', 'Cosy bakery staples'],
];

function App() {
  return (
    <div className="site-shell">
      <div className="topbar">Fresh bakes. Good coffee. A little something for everyone.</div>

      <header className="nav">
        <a className="brand" href="#home">brew <span>&</span> bake</a>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#world">Breads of the World</a>
          <a href="#about">Our Story</a>
          <a href="#visit">Visit Us</a>
        </nav>
        <a className="nav-cta" href="#contact">Order / Enquire <ArrowRight size={16} /></a>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={15} /> BAKEHOUSE + COFFEE SHOP</p>
            <h1>Come for the coffee.<br /><em>Stay for the bake.</em></h1>
            <p className="hero-lede">A warm Bridlington spot for proper coffee, matcha, açai bowls, sweet treats and breads inspired by around the world.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#menu">Explore the menu <ArrowRight size={18} /></a>
              <a className="text-link" href="#visit">Find us in Bridlington</a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={16} /> 17 Hilderthorpe Road, Bridlington</span>
              <span><Clock3 size={16} /> Open daily · check socials for hours</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Baked goods and coffee feature image placeholder">
            <div className="image-placeholder main-photo">Brew & Bake<br /><small>signature bakes + coffee</small></div>
            <div className="stamp">MADE<br />WITH<br />LOVE</div>
          </div>
        </section>

        <section id="menu" className="section menu-section">
          <div className="section-heading">
            <p className="eyebrow">WHAT'S ON THE COUNTER</p>
            <h2>Something for every kind of craving.</h2>
            <p>From first coffee to afternoon treat, build your own little ritual.</p>
          </div>
          <div className="menu-grid">
            {menu.map((item) => (
              <article className="menu-card" key={item.title}>
                <div className="menu-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a href="#contact">See options <ArrowRight size={15} /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="world" className="world section-dark">
          <div className="world-copy">
            <p className="eyebrow light">BREADS OF THE WORLD</p>
            <h2>A little taste of somewhere else.</h2>
            <p>Our bakes take inspiration from bakery counters around the world, brought together in one friendly corner of Bridlington.</p>
            <a className="button button-light" href="#contact">Ask about today's bakes <ArrowRight size={17} /></a>
          </div>
          <div className="bread-grid">
            {breadCards.map(([flag, country, desc]) => (
              <div className="bread-card" key={country}>
                <span>{flag}</span><h3>{country}</h3><p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="split section">
          <div className="image-placeholder story-photo">THE STORY<br /><small>from the bakehouse</small></div>
          <div className="split-copy">
            <p className="eyebrow">OUR STORY</p>
            <h2>Baked with personality, served with a smile.</h2>
            <p>Brew & Bake is the kind of place you can drop into for a quick coffee, stay for a bowl, or pick up something special for the people you love.</p>
            <p>Expect a relaxed bakehouse feel, plenty of choice, and a menu that moves with what looks too good not to make.</p>
            <a className="text-link" href="#contact">Want to know what's fresh today? <ArrowRight size={17} /></a>
          </div>
        </section>

        <section id="contact" className="enquiry section">
          <div>
            <p className="eyebrow">CAKES + CELEBRATIONS</p>
            <h2>Planning something worth a slice?</h2>
            <p>Tell us what you're celebrating and we'll help you find the right cake, bake or spread for the occasion.</p>
          </div>
          <form className="enquiry-form" onSubmit={(e) => e.preventDefault()}>
            <input aria-label="Name" placeholder="Your name" />
            <input aria-label="Email" type="email" placeholder="Email address" />
            <textarea aria-label="Enquiry" rows="4" placeholder="Tell us what you have in mind..."></textarea>
            <button className="button button-dark" type="submit">Send enquiry <ArrowRight size={17} /></button>
          </form>
        </section>

        <section id="visit" className="visit section-dark">
          <div>
            <p className="eyebrow light">COME SAY HELLO</p>
            <h2>17 Hilderthorpe Road,<br />Bridlington YO15 3HY</h2>
            <div className="visit-links">
              <span><MapPin size={17} /> Bridlington, East Yorkshire</span>
              <span><Phone size={17} /> Call or message via social</span>
            </div>
          </div>
          <div className="visit-card">
            <div className="map-placeholder">MAP / LOCATION</div>
            <div className="social-row"><a href="#contact"><Instagram size={17} /> @brewandbakebrid</a><span>Follow for today's bakes</span></div>
          </div>
        </section>
      </main>

      <footer>
        <div className="brand">brew <span>&</span> bake</div>
        <p>Fresh bakes · good coffee · Bridlington</p>
        <p>© {new Date().getFullYear()} Brew & Bake</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
