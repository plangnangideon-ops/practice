import React, { useEffect, useState, useRef } from 'react';
import { menuData } from './data';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = "2348057719779";

function App() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].title);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveCategory(entry.target.id);
          const activeLink = document.querySelector(`a[href="#${entry.target.id}"]`);
          if (activeLink) {
            activeLink.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sectionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const bookOnWhatsApp = (item: string) => {
    const text = encodeURIComponent(`I want to book the ${item}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  const getCategoryImage = (title: string) => {
    const map: Record<string, string> = {
      "BREAKFAST": "breakfast.jpg",
      "STARTERS": "starters.jpg",
      "SALADS": "salads.jpg",
      "RICE DISHES": "rice.jpg",
      "NIGERIAN DISHES": "nigerian.jpg",
      "SOUPS (Swallow Included)": "soups.jpg",
      "PASTA": "pasta.jpg",
      "FAST FOOD / SANDWICHES": "sandwiches.jpg",
      "PROTEIN / GRILLS": "grills.jpg",
      "SEAFOOD / GRILL": "seafood.jpg",
      "NOODLES": "noodles.jpg",
      "SIDES": "sides.jpg",
      "MOCKTAILS & SPECIAL DRINKS": "mocktails.jpg",
      "COCKTAILS": "cocktails.jpg",
      "DRINKS": "softdrinks.jpg",
      "BEERS": "beers.jpg",
      "RED WINE": "redwine.jpg",
      "WHITE WINE": "whitewine.jpg",
      "NON-ALCOHOLIC WINE": "nonalcoholic.jpg",
      "SPIRITS": "spirits.jpg"
    };
    return map[title] || 'fallback.jpg';
  };

  return (
    <>
      <div className="bg-sparks"></div>

      {/* Floating WhatsApp Button */}
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=I%20want%20to%20book%20a%20room`} target="_blank" rel="noreferrer" className="whatsapp-float">
        <MessageCircle size={32} />
      </a>

      {/* Hero Section */}
      <header className="hero">
        <video src="Hero video.mp4" autoPlay loop muted playsInline className="hero-img" />
        <div className="hero-overlay"></div>
        <h1 className="hero-title title-gold">Double D</h1>
        <div className="hero-subtitle">Apartments & Fine Dining</div>
        <button onClick={() => bookOnWhatsApp('Standard Suite')} className="btn-book shimmer-effect">
          <MessageCircle size={20} />
          Book Your Stay
        </button>

        <div className="scroll-indicator" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
           <p>Scroll down for menu</p>
           <span>↓</span>
        </div>
      </header>

      {/* Apartments / Rooms Section */}
      <section className="rooms-section">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1rem' }}>Our Luxury Suites</h2>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
          Tap on any room to instantly book via WhatsApp
        </p>
        
        <div className="rooms-grid">
          <div className="room-card" onClick={() => bookOnWhatsApp('King David Penthouse')}>
            <img src="King David Penthouse.jpg" alt="King David Penthouse" className="room-img" />
            <div className="room-info">
              <h3 className="room-title">King David Penthouse</h3>
              <div className="room-action"><MessageCircle size={16} /> Tap to Book</div>
            </div>
          </div>

          <div className="room-card" onClick={() => bookOnWhatsApp('King\'s Business Suite')}>
             <img src="King's Business Suite.jpg" alt="King's Business Suite" className="room-img" />
            <div className="room-info">
              <h3 className="room-title">King's Business Suite</h3>
              <div className="room-action"><MessageCircle size={16} /> Tap to Book</div>
            </div>
          </div>

          <div className="room-card" onClick={() => bookOnWhatsApp('Ambassador Suite')}>
             <img src="Ambassador Suite.jpg" alt="Ambassador Suite" className="room-img" />
            <div className="room-info">
              <h3 className="room-title">Ambassador Suite</h3>
              <div className="room-action"><MessageCircle size={16} /> Tap to Book</div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Area */}
      <div className="category-wrapper">
        <ul className="category-nav-list">
          {menuData.map((category) => (
            <li key={category.title}>
              <a 
                href={`#${category.title}`}
                className={`category-link ${activeCategory === category.title ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(category.title);
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {category.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <main className="menu-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="title-gold" style={{ fontSize: '2.5rem' }}>Exquisite Dining</h2>
          <p style={{ color: 'var(--color-text-muted)' }}>Experience Five-Star Culinary Perfection</p>
        </div>

        {menuData.map((category, index) => (
          <section 
            key={category.title} 
            id={category.title} 
            className="menu-section"
            ref={el => sectionRefs.current[index] = el}
          >
            <div className="category-header">
              <img 
                src={`/menu_images/${getCategoryImage(category.title)}`} 
                alt={category.title} 
                className="category-header-img"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (!target.dataset.retried) {
                    target.dataset.retried = 'true';
                    target.src = `/menu_images/menu images/${getCategoryImage(category.title)}`;
                  } else if (!target.dataset.stock) {
                    target.dataset.stock = 'true';
                    target.src = category.title.includes('DRINK') || category.title.includes('WINE') || category.title.includes('BEER') || category.title.includes('SPIRITS')
                      ? "https://images.unsplash.com/photo-1541585452861-0ae2cdaf46fb?w=1200&q=80" 
                      : "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80";
                  }
                }}
              />
              <h2 className="category-title">{category.title}</h2>
            </div>
            
            <div className="menu-items">
              {category.items.map((item, idx) => (
                <div key={idx} className="menu-item">
                  <div className="menu-item-header">
                    <span className="item-name">{item.name}</span>
                    <span className="item-dots"></span>
                    <span className="item-price">{item.price}</span>
                  </div>
                  {item.description && (
                    <div className="item-desc">{item.description}</div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '4rem 0', background: 'rgba(0,0,0,0.5)', marginTop: '2rem' }}>
        <h2 className="title-gold" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Double D Apartments</h2>
        <p style={{ color: 'var(--color-text-muted)' }}>Abuja, Nigeria</p>
      </footer>
    </>
  );
}

export default App;
