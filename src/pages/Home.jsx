import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mainGalleryData, horizontalScrollData, stackingScrollData } from '../data';
import GalleryGrid from '../components/GalleryGrid';
import HorizontalScroll from '../components/HorizontalScroll';
import StackingScroll from '../components/StackingScroll';
import Lightbox from '../components/Lightbox';
import Hero from '../components/Hero'; 
import Services from '../components/Services'; // New
import Testimonials from '../components/Testimonials'; // New

function Home() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleImageClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="home-page" style={{ backgroundColor: '#050505', color: '#ffffff', minHeight: '100vh' }}>
      
      {/* 1. 3D Rotating Cylinder Hero */}
      <Hero />

      {/* 2. Intro Text Section */}
      <section style={{ padding: '100px 10%', textAlign: 'center' }}>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: '1.5rem', lineHeight: '1.8', color: '#ccc', maxWidth: '800px', margin: '0 auto' }}
        >
          We are visual storytellers. We don't just capture the way things look, 
          but the way they <span style={{ color: '#d4af37', fontStyle: 'italic' }}>feel</span>.
        </motion.p>
      </section>

      {/* 3. Services Grid */}
      <Services />

      {/* 4. Horizontal Scroll (The "Flow" Section) */}
      <section style={{ padding: '80px 0' }}>
         <div style={{ padding: '0 40px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
            <h2 style={{ fontSize: '3rem', margin: 0, lineHeight: 1 }}>Selected<br/><span style={{ color: '#333' }}>Works</span></h2>
            <p style={{ color: '#d4af37' }}>Swipe &rarr;</p>
         </div>
         <HorizontalScroll items={horizontalScrollData} onItemClick={handleImageClick} />
      </section>

      {/* 5. Featured Gallery Grid */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        style={{ padding: '100px 20px', background: '#0a0a0a' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>The Portfolio</h2>
          <div style={{ width: '1px', height: '40px', background: '#d4af37', margin: '20px auto' }}></div>
        </div>
        
        <GalleryGrid images={mainGalleryData} onImageClick={handleImageClick} />
        
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '60px' }}>
          <Link to="/gallery">
             <button style={{
               padding: '18px 50px',
               background: 'white',
               color: 'black',
               border: 'none',
               fontSize: '1rem',
               fontWeight: 'bold',
               cursor: 'pointer',
               letterSpacing: '1px'
             }}>
               VIEW ALL PROJECTS
             </button>
          </Link>
        </div>
      </motion.section>

      {/* 6. Testimonials (Social Proof) */}
      <Testimonials />

      {/* 7. The Stacking Scroll (The "Showstopper" Finale) */}
      <StackingScroll items={stackingScrollData} />

      {/* 8. Final CTA */}
      <section style={{ padding: '150px 20px', textAlign: 'center', background: '#d4af37', color: 'black' }}>
        <h2 style={{ fontSize: '4rem', margin: '0 0 30px 0', fontFamily: 'serif' }}>Let's Create Magic</h2>
        <Link to="/contact">
          <button style={{
             padding: '20px 60px',
             background: 'black',
             color: 'white',
             border: 'none',
             borderRadius: '50px',
             fontSize: '1.2rem',
             cursor: 'pointer'
          }}>
            Book a Session
          </button>
        </Link>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <Lightbox
          images={mainGalleryData}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

export default Home;