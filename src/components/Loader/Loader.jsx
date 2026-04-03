import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import styles from './Loader.module.css';
import logoImage from '../../assets/logo.png';

const Loader = () => {
  const [shouldRender, setShouldRender] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // 2s minimum for the progress bar animation to complete
    const minLoadTime = 2500; 

    const startExit = () => {
      setIsFadingOut(true);
      // Wait for the CSS 1s transition before removing from DOM
      setTimeout(() => {
        setShouldRender(false);
      }, 1200); 
    };

    const handleWindowLoad = () => {
      // If window loads fast, we still wait for 2.5s to show off the gold bar
      setTimeout(startExit, minLoadTime);
    };

    if (document.readyState === 'complete') {
      handleWindowLoad();
    } else {
      window.addEventListener('load', handleWindowLoad);
    }

    // Safety fallback: auto-exit after 5 seconds in case of slow assets
    const fallbackTimer = setTimeout(startExit, 5000);

    return () => {
      window.removeEventListener('load', handleWindowLoad);
      clearTimeout(fallbackTimer);
    };
  }, []);

  if (!shouldRender) return null;

  return ReactDOM.createPortal(
    <div className={`${styles.loaderOverlay} ${isFadingOut ? styles.fadeOut : ''}`}>
      <div className={styles.logoWrapper}>
        <img src={logoImage} alt="Jagan Bobbili Photography" className={styles.logoImg} />
      </div>
      <div className={styles.progressContainer}>
        <div className={styles.progressBar} />
      </div>
    </div>,
    document.body
  );
};

export default Loader;
