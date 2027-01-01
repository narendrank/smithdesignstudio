import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../../mocks/products';
import './HeroCarousel.css';

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % heroSlides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  function selectSlide(index: number) {
    setPaused(true);
    setActive((index + heroSlides.length) % heroSlides.length);
  }

  return (
    <section className="hero-carousel" aria-label="Studio highlights">
      {heroSlides.map((slide, index) => (
        <div key={slide.image} className="hero-slide" data-active={index === active} inert={index !== active}>
          <img src={slide.image} alt="" className="hero-image" fetchPriority={index === 0 ? 'high' : 'auto'} />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow eyebrow-light">{slide.eyebrow}</p>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <Link className="button button-light" to="/#shop">Explore the collection <ArrowRight size={15} /></Link>
          </div>
        </div>
      ))}
      <div className="hero-controls">
        <button onClick={() => selectSlide(active - 1)} aria-label="Previous slide"><ChevronLeft size={18} /></button>
        <div className="hero-dots">
          {heroSlides.map((slide, index) => (
            <button key={slide.image} onClick={() => selectSlide(index)} aria-label={`Slide ${index + 1}`} aria-current={index === active ? 'true' : undefined} />
          ))}
        </div>
        <button onClick={() => selectSlide(active + 1)} aria-label="Next slide"><ChevronRight size={18} /></button>
      </div>
    </section>
  );
}
