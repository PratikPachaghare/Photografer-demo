import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

function StackingScroll({ items }) {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={containerRef} style={{ background: '#050505', paddingBottom: '10vh' }}>
      
      {/* INTERNAL CSS FOR RESPONSIVENESS */}
      <style>{`
        /* Desktop Layout: Side-by-Side (BIGGER FEEL) */
        .card-inner {
          display: flex;
          flex-direction: row;
          height: 100%;
          width: 100%;
        }
        .card-image-section {
          width: 65%; /* Big Image */
          height: 100%;
          position: relative;
          overflow: hidden;
        }
        .card-text-section {
          width: 35%;
          height: 100%;
          background: #111;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 50px;
          border-left: 1px solid rgba(255,255,255,0.1);
        }

        /* Mobile Layout: Stacked Vertical */
        @media (max-width: 900px) {
          .card-inner {
            flex-direction: column; /* Stack them */
          }
          .card-image-section {
            width: 100%;
            height: 60%; /* Image takes top 60% */
          }
          .card-text-section {
            width: 100%;
            height: 40%; /* Text takes bottom 40% */
            padding: 25px;
            border-left: none;
            border-top: 1px solid rgba(255,255,255,0.1);
          }
        }
      `}</style>

      {/* Header */}
      <div style={{ padding: '120px 5% 80px', textAlign: 'center' }}>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{ color: '#d4af37', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '10px' }}
        >
          The Collections
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'white', margin: 0 }}
        >
          Signature Series
        </motion.h2>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', padding: '0 20px' }}>
        {items.map((item, index) => {
           // Alternating tilt for the "Deck of Cards" effect
           const rotation = index % 2 === 0 ? -2 : 2; 
           
           return (
             <Card 
               key={index} 
               item={item} 
               index={index} 
               baseRotation={rotation}
             />
           );
        })}
      </div>
      
      {/* Spacer */}
      <div style={{ height: '20vh' }}></div>
    </section>
  );
}

const Card = ({ item, index, baseRotation }) => {
  return (
    <div
      style={{
        height: '100vh', // Full viewport height scroll area
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'sticky',
        top: 0,
        marginBottom: '20px' // small gap
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 100, rotate: 0 }}
        whileInView={{ 
          scale: 1, 
          opacity: 1, 
          y: 0, 
          rotate: baseRotation 
        }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          width: '100%',
          maxWidth: '1200px', // Increased Size
          height: '75vh',     // Increased Height (Big Impact)
          background: '#1a1a1a',
          borderRadius: '24px',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
          border: '1px solid rgba(255,255,255,0.1)',
          marginTop: `-${index * 15}px`, // Stack offset
          transformOrigin: 'bottom center'
        }}
      >
        <div className="card-inner">
          
          {/* IMAGE SECTION */}
          <div className="card-image-section">
            <motion.img 
              src={item.src} 
              alt={item.title} 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7 }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
            
            {/* Index Number Badge */}
            <div style={{
              position: 'absolute', top: '30px', left: '30px',
              background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)',
              padding: '10px 25px', borderRadius: '50px',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#d4af37', fontWeight: 'bold', fontSize: '1.2rem',
              zIndex: 10
            }}>
              0{index + 1}
            </div>
          </div>

          {/* CONTENT SECTION */}
          <div className="card-text-section">
             <div style={{ width: '50px', height: '2px', background: '#d4af37', marginBottom: '20px' }}></div>
             
             <h3 style={{ 
               margin: '0 0 15px 0', 
               color: 'white', 
               fontSize: 'clamp(1.8rem, 3vw, 3rem)', // Responsive Font
               fontFamily: 'serif',
               lineHeight: 1.1
             }}>
               {item.title || "Cinematic Moment"}
             </h3>
             
             <p style={{ 
               color: '#aaa', 
               fontSize: '1rem', 
               lineHeight: '1.6', 
               marginBottom: '30px' 
             }}>
               Experience the depth of emotion in every frame. We curate light, shadow, and soul into a masterpiece.
             </p>

             <motion.button
              whileHover={{ x: 10, color: '#d4af37' }}
              style={{
                background: 'transparent', border: 'none', color: 'white', 
                fontSize: '1.1rem', cursor: 'pointer', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: '10px',
                textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold'
              }}
            >
              View Album <span>→</span>
            </motion.button>
          </div>

        </div>

        {/* Gloss Overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(115deg, rgba(255,255,255,0.03) 0%, transparent 40%)',
          pointerEvents: 'none'
        }}></div>

      </motion.div>
    </div>
  );
};

export default StackingScroll;