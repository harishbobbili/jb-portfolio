import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.heroSection} id="home">
      <div className={styles.imageOverlay} />
      
      <div className={styles.container}>
        <div className={styles.content}>
          {/* Line 1: Eyebrow */}
          <span className={`${styles.reveal} ${styles.eyebrow}`}>
            EST. 2019 &middot; HYDERABAD, INDIA
          </span>

          {/* Line 2: Divider */}
          <div className={`${styles.reveal} ${styles.divider} ${styles.delay1}`} />

          {/* Line 3: Main Name */}
          <h1 className={`${styles.reveal} ${styles.mainName} ${styles.delay2}`}>
            JAGAN BOBBILI
          </h1>

          {/* Line 4: Sub Name */}
          <h2 className={`${styles.reveal} ${styles.subName} ${styles.delay3}`}>
            PHOTOGRAPHY
          </h2>

          {/* Line 5: Caption */}
          <p className={`${styles.reveal} ${styles.caption} ${styles.delay4}`}>
            Luxury portrait & event photography &mdash; capturing emotions that last forever
          </p>

          {/* Line 6: Divider 2 */}
          <div className={`${styles.reveal} ${styles.divider} ${styles.delay5}`} />

          {/* Line 7: Buttons */}
          <div className={`${styles.reveal} ${styles.buttonGroup} ${styles.delay6}`}>
            <button 
              className={styles.primaryBtn}
              onClick={() => handleScroll('portfolio')}
            >
              VIEW MY WORK
            </button>
            <button 
              className={styles.secondaryBtn}
              onClick={() => handleScroll('contact')}
            >
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
