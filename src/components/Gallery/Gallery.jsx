import React, { useEffect, useRef, useState } from 'react';
import styles from './Gallery.module.css';
import Lightbox from '../Lightbox/Lightbox';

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
      {
        threshold: 0.1,
      }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={itemRef} 
      className={`${styles.item} ${isVisible ? styles.itemVisible : ''}`}
      onClick={onClick}
    >
      <div className={styles.imageWrapper}>
        <img 
          src={image.src} 
          alt={image.alt || image.title} 
          className={styles.image} 
          loading="lazy"
        />
        <div className={styles.overlay}>
          <span className={styles.catText}>{image.category}</span>
          <h3 className={styles.titleText}>{image.title}</h3>
        </div>
      </div>
    </div>
  );
};

const Gallery = ({ images }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isFiltering, setIsFiltering] = useState(false);

  const categories = ['All', 'Portrait', 'Events', 'Landscape', 'Editorial'];

  // Filter images based on activeCategory
  const filteredImages = activeCategory === 'All' 
    ? images 
    : images.filter(img => img.category === activeCategory);

  const handleFilter = (cat) => {
    if (cat === activeCategory) return;
    setIsFiltering(true);
    setTimeout(() => {
      setActiveCategory(cat);
      setIsFiltering(false);
    }, 300); // Small delay to allow fade out if we wanted more complex, but here just trigger re-render
  };

  const openLightbox = (index) => {
    // Find the actual index of the clicked image in the current filtered list
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const showNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const showPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section className={styles.gallerySection} id="portfolio">
      <div className={styles.container}>
        <h2 className={styles.title}>Captured Legacies</h2>
        
        <div className={styles.filterBar}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterTab} ${activeCategory === cat ? styles.activeTab : ''}`}
              onClick={() => handleFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={`${styles.masonryGrid} ${isFiltering ? styles.filtering : ''}`}>
          {filteredImages.map((image, i) => (
            <GalleryItem 
              key={`${activeCategory}-${i}`} // Use category in key to trigger re-animation on filter
              image={image} 
              onClick={() => openLightbox(i)} 
            />
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox 
          images={filteredImages}
          currentIndex={currentIndex}
          onClose={closeLightbox}
          onNext={showNext}
          onPrev={showPrev}
        />
      )}
    </section>
  );
};

export default Gallery;
