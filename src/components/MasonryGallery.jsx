import React, { useState, useEffect, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom';
import galleryData from '../data/gallery.json';
import './MasonryGallery.css';

const imagesData = galleryData.images;

const Lightbox = ({ images, index, onClose, onPrev, onNext }) => {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onPrev();
    if (e.key === 'ArrowRight') onNext();
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [handleKeyDown]);

  const currentImg = images[index];

  return ReactDOM.createPortal(
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose}>&times;</button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-nav prev" onClick={onPrev}>&#8249;</button>
        <img src={currentImg.src} alt={currentImg.title} className="lightbox-img" />
        <button className="lightbox-nav next" onClick={onNext}>&#8250;</button>
        <div className="lightbox-caption">
          <span className="caption-category">{currentImg.category}</span>
          <h3 className="caption-title">{currentImg.title}</h3>
        </div>
      </div>
    </div>,
    document.body
  );
};

const GalleryItem = ({ image, onClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (itemRef.current) observer.observe(itemRef.current);
    return () => {
      if (itemRef.current) observer.unobserve(itemRef.current);
    };
  }, []);

  return (
    <div 
      ref={itemRef}
      className={`masonry-item ${isVisible ? 'is-visible' : ''}`}
      onClick={onClick}
    >
      <div className="img-wrapper">
        <img src={image.src} alt={image.title} />
      </div>
    </div>
  );
};

const MasonryGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const categories = ['All', ...new Set(imagesData.map(img => img.category))];
  const filteredImages = activeCategory === 'All' 
    ? imagesData 
    : imagesData.filter(img => img.category === activeCategory);

  const openLightbox = (idx) => setLightbox({ open: true, index: idx });
  const closeLightbox = () => setLightbox({ ...lightbox, open: false });
  const nextImage = () => setLightbox(prev => ({ ...prev, index: (prev.index + 1) % filteredImages.length }));
  const prevImage = () => setLightbox(prev => ({ ...prev, index: (prev.index - 1 + filteredImages.length) % filteredImages.length }));

  return (
    <section className="gallery-section" id="portfolio">
      <div className="gallery-header">
        <span className="eyebrow">MY WORK</span>
        <h2 className="heading">Portfolio</h2>
        <div className="heading-divider" />
      </div>

      <div className="filter-tabs">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="masonry-grid">
        {filteredImages.map((img, i) => (
          <GalleryItem key={img.id} image={img} onClick={() => openLightbox(i)} />
        ))}
      </div>

      {lightbox.open && (
        <Lightbox 
          images={filteredImages}
          index={lightbox.index}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
};

export default MasonryGallery;
