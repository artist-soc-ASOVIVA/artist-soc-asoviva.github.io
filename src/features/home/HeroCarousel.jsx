import { useEffect, useState } from 'react'
import PickupFlyer from '../../components/PickupFlyer'
import { backgroundMovie, slides } from './slides'

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return undefined

    const timerId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 5000)

    return () => window.clearInterval(timerId)
  }, [activeSlide, isPaused])

  function showPreviousSlide() {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
  }

  function showNextSlide() {
    setActiveSlide((current) => (current + 1) % slides.length)
  }

  return (
    <section
      className={`main_visual ${isPaused ? 'is-paused' : ''}`}
      aria-label="ASOVIVAピックアップ"
      onFocus={() => setIsPaused(true)}
      onMouseEnter={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
      }}
      onMouseLeave={() => setIsPaused(false)}
    >
      {backgroundMovie && (
        <video
          className="bg-video"
          src={backgroundMovie}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
      )}

      <div className="asoviva-hero-wrapper">
        <div className="deco-dots deco-dots-left" aria-hidden="true" />
        <div className="deco-dots deco-dots-right" aria-hidden="true" />

        <div className="poster-hero">
          <div className="carousel-track" aria-live="polite">
            {slides.map((slide, index) => (
              <article
                className={`carousel-slide ${index === activeSlide ? 'is-active' : ''}`}
                key={`${slide.title}-${index}`}
                aria-hidden={index !== activeSlide}
              >
                <img src={slide.image} alt={slide.title} />
                <div className="slide-caption-card">
                  <div className="slide-caption-text">
                    <span className="slide-caption-sub">{slide.subtitle}</span>
                    <span className="slide-caption-title">{slide.title}</span>
                  </div>
                  <span className="slide-caption-arrow" aria-hidden="true">→</span>
                </div>
              </article>
            ))}
          </div>

          <PickupFlyer />

          <button
            type="button"
            className="carousel-arrow prev"
            onClick={showPreviousSlide}
            aria-label="前のスライドへ"
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel-arrow next"
            onClick={showNextSlide}
            aria-label="次のスライドへ"
          >
            ›
          </button>
        </div>

        <div className="number-nav" role="group" aria-label="スライド切り替え">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={`${slide.title}-control`}
              className={`num-btn ${index === activeSlide ? 'is-active' : ''}`}
              onClick={() => setActiveSlide(index)}
              aria-label={`スライド ${index + 1} を表示`}
              aria-pressed={index === activeSlide}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <svg className="num-progress-ring" viewBox="0 0 36 36" aria-hidden="true">
                <circle cx="18" cy="18" r="16" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
