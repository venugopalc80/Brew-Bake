import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, MapPin, Phone, Clock3, Sparkles, Star } from 'lucide-react';
import './styles.css';

const images = {
  hero: 'https://images.unsplash.com/photo-1768675142660-949249bcd484?auto=format&fit=crop&fm=jpg&q=85&w=2400',
  coffee: 'https://images.unsplash.com/photo-1763647872237-c76e660cf38b?auto=format&fit=crop&fm=jpg&q=85&w=1800',
  pastries: 'https://images.unsplash.com/photo-1763683944413-731050054d3a?auto=format&fit=crop&fm=jpg&q=85&w=1800',
  matcha: 'https://images.unsplash.com/photo-1758634553966-09a34168cc12?auto=format&fit=crop&fm=jpg&q=85&w=1800',
};

const menu = [
  { title: 'Coffee', text: 'Coffee favourites and iced drinks for your morning stop.', icon: '☕', image: images.coffee },
  { title: 'Matcha', text: 'Creamy matcha drinks for a slower, greener kind of pick-me-up.', icon: '🍵', image: images.matcha },
  { title: 'Açai + Smoothies', text: 'Colourful bowls and refreshing blends made for feel-good breaks.', icon: '🫐', image: images.pastries },
  { title: 'Cakes + Bakes', text: 'Fresh treats, cakes and bakery favourites for everyday moments and celebrations.', icon: '🍰', image: images.pastries },
];

const breadCards = [
  ['🇫🇷', 'France', 'Buttery, flaky classics'],
  ['🇮🇹', 'Italy', 'Golden, sweet indulgence'],
  ['🇩🇪', 'Germany', 'Hearty, rustic favourites'],
  ['🇬🇧', 'Britain', 'Cosy bakery staples'],
];

const hours = [
  ['Monday', '6:00am – 4:00pm'], ['Tuesday', '6:00am – 4:00pm'], ['Wednesday', '6:00am – 4:00pm'],
  ['Thursday', '6:00am – 4:00pm'], ['Friday', '6:00am – 4:00pm'], ['Saturday', '6:00am – 4:00pm'], ['Sunday', '8:00am – 3:00pm'],
];

function InstagramMark({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function App() {
  return (
    <div className="site-shell">
      <div className="topbar">Fresh bakes · good coffee · Bridlington</div>
      <header className="nav">
        <a className="brand" href="#home">brew <span>&</span> bake</a>
        <nav><a href="#menu">Menu</a><a href="#world">Breads of the World</a><a href="#about">Our Story</a><a href="#visit">Visit Us</a></nav>
        <a className="nav-cta" href="#contact">Cake enquiry <ArrowRight size={16} /></a>
      </header>
      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={15} /> BAKEHOUSE + COFFEE SHOP</p>
            <h1>Come for the coffee.<br /><em>Stay for the bake.</em></h1>
            <p className="hero-lede">Coffee, matcha, frappes, açai and smoothie bowls, cakes and breads of the world, all from 17 Hilderthorpe Road in Bridlington.</p>
            <div className="hero-actions"><a className="button button-dark" href="#menu">Explore the menu <ArrowRight size={18} /></a><a className="text-link" href="#visit">Find us in Bridlington</a></div>
            <div className="hero-meta"><span><MapPin size={16} /> 17 Hilderthorpe Road, Bridlington</span><span><Clock3 size={16} /> Mon–Sat 6am–4pm · Sun 8am–3pm</span></div>
          </div>
          <div className="hero-art">
            <div className="photo-frame main-photo"><img src={images.hero} alt="Coffee and freshly baked pastry" /></div>
            <div className="stamp">BREW<br />+<br />BAKE</div>
          </div>
        </section>

        <section className="proof-strip">
          <div className="proof-rating"><span className="stars"><Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /> <Star size={15} fill="currentColor" /></span><strong>5.0</strong><span>Google rating</span></div>
          <span className="proof-divider">·</span><span>27 reviews</span><span className="proof-divider">·</span><span>Open 7 days</span>
        </section>

        <section id="menu" className="section menu-section">
          <div className="section-heading"><p className="eyebrow">WHAT'S ON THE COUNTER</p><h2>Something for every kind of craving.</h2><p>From your first coffee to an afternoon treat, find something worth coming back for.</p></div>
          <div className="menu-grid">{menu.map((item) => <article className="menu-card" key={item.title}><div className="menu-image"><img src={item.image} alt="" /></div><div className="menu-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p><a href="#contact">Ask about today's options <ArrowRight size={15} /></a></article>)}</div>
        </section>

        <section id="world" className="world section-dark">
          <div className="world-copy"><p className="eyebrow light">BREADS OF THE WORLD</p><h2>A little taste of somewhere else.</h2><p>One of Brew & Bake's standout ideas: breads inspired by bakery counters from around the world, brought together in Bridlington.</p><a className="button button-light" href="#contact">Ask about today's bakes <ArrowRight size={17} /></a></div>
          <div className="bread-grid">{breadCards.map(([flag, country, desc]) => <div className="bread-card" key={country}><span>{flag}</span><h3>{country}</h3><p>{desc}</p></div>)}</div>
        </section>

        <section id="about" className="split section">
          <div className="photo-frame story-photo"><img src={images.pastries} alt="Fresh pastries and coffee on a cafe table" /></div>
          <div className="split-copy"><p className="eyebrow">BREW + BAKE</p><h2>A little more than a coffee stop.</h2><p>Brew & Bake brings together a bakehouse feel with coffee, matcha, frappes, açai and smoothie bowls, cakes and breads inspired by around the world.</p><p>Whether you're grabbing something on the go or settling in for a treat, the menu is built around good things made to be enjoyed.</p><a className="text-link" href="#contact">Ask about cakes & celebrations <ArrowRight size={17} /></a></div>
        </section>

        <section id="contact" className="enquiry section">
          <div><p className="eyebrow">CAKES + CELEBRATIONS</p><h2>Planning something worth a slice?</h2><p>Tell Brew & Bake what you're celebrating and what you have in mind. This form is designed to turn cake interest into a straightforward enquiry.</p><a className="text-link" href="tel:+447949312193">Prefer to talk? Call 07949 312193 <ArrowRight size={17} /></a></div>
          <form className="enquiry-form" onSubmit={(e) => e.preventDefault()}><input aria-label="Name" placeholder="Your name" required /><input aria-label="Email" type="email" placeholder="Email address" required /><textarea aria-label="Enquiry" rows="4" placeholder="Tell us what you have in mind..."></textarea><button className="button button-dark" type="submit">Send enquiry <ArrowRight size={17} /></button><small>Demo enquiry form · connect to the business inbox before launch.</small></form>
        </section>

        <section id="visit" className="visit section-dark">
          <div><p className="eyebrow light">COME SAY HELLO</p><h2>17 Hilderthorpe Road,<br />Bridlington YO15 3AY</h2><div className="visit-links"><span><MapPin size={17} /> East Yorkshire</span><a href="tel:+447949312193"><Phone size={17} /> 07949 312193</a></div><div className="hours"><div className="hours-title"><Clock3 size={17} /> Opening hours</div>{hours.map(([day, time]) => <div className="hours-row" key={day}><span>{day}</span><span>{time}</span></div>)}</div></div>
          <div className="visit-card"><a className="map-placeholder" href="https://www.google.com/maps/search/?api=1&query=17+Hilderthorpe+Road%2C+Bridlington%2C+YO15+3AY" target="_blank" rel="noreferrer">17 HILDERTHORPE ROAD<br />BRIDLINGTON<br /><small>OPEN IN GOOGLE MAPS ↗</small></a><div className="social-row"><a href="https://www.instagram.com/brewandbakebrid" target="_blank" rel="noreferrer"><InstagramMark size={17} /> @brewandbakebrid</a><span>Follow for today's bakes</span></div></div>
        </section>
      </main>
      <footer><div className="brand">brew <span>&</span> bake</div><p>Fresh bakes · good coffee · Bridlington</p><p>© {new Date().getFullYear()} Brew & Bake</p></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
