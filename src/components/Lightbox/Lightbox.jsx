import React, { useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import styles from './Lightbox.module.css';

const Lightbox = ({ 
  images, 
  currentIndex, 
  onClose, 
  onPrev, 
  onNext 
}) => {
  const handleKeyDown = useCallback((e) => {
    switch(e.key) {
      case 'Escape': onClose(); break;
      case 'ArrowLeft': onPrev(); break;
      case 'ArrowRight': onNext(); break;
      default: break;
    }
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [handleKeyDown]);

  const currentImage = images[currentIndex];

  if (!currentImage) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <button className={styles.closeButton} onClick={onClose}>&times;</button>
      
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        <button className={`${styles.navArrow} ${styles.prev}`} onClick={onPrev}>
          &#8249;
        </button>
        
        <img 
          src={currentImage.src} 
          alt={currentImage.alt || currentImage.title} 
          className={styles.image}
          key={currentImage.src} // Force re-animation on image change
        />
        
        <button className={`${styles.navArrow} ${styles.next}`} onClick={onNext}>
          &#8250;
        </button>
      </div>

      <div className={styles.bottomBar} onClick={(e) => e.stopPropagation()}>
        <span className={styles.category}>{currentImage.category}</span>
        <h3 className={styles.title}>{currentImage.title}</h3>
      </div>
    </div>,
    document.body
  );
};

export default Lightbox;
