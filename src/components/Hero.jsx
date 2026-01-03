import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../data';

function Hero() {
  const controls = useAnimation();

  // Ensure we have exactly 5 slides for a perfect Pentagon
  // If you have more/less in your data, this slices or repeats them to get 5
  const pentagonSlides = heroSlides.slice(0, 5); 
  while (pentagonSlides.length < 5) {
    pentagonSlides.push(...heroSlides.slice(0, 5 - pentagonSlides.length));
  }

  // --- 3D MATH FOR PENTAGON ---
  const cardWidth = 300; // Width of one image panel
  const numSides = 5;
  const anglePerSide = 360 / numSides; // 72 degrees
  // Calculate exact distance from center (apothem) to make sides touch perfectly
  const radius = Math.round( (cardWidth / 2) / Math.tan(Math.PI / numSides) ) + 20; 

  // Continuous rotation animation
  useEffect(() => {
    controls.start({
      rotateY: [0, -360], // Negative for clockwise rotation
      transition: { duration: 20, ease: "linear", repeat: Infinity }
    });
  }, [controls]);

  return (
    <section style={{ 
      height: '100vh', 
      background: '#050505', 
      overflow: 'hidden', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative',
      perspective: '1500px' // High perspective for deep 3D look
    }}>
      
      {/* --- LEFT SIDE: TEXT --- */}
      <div style={{ 
        flex: '1', 
        paddingLeft: '8%', 
        zIndex: 20,
        position: 'relative'
      }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '1px', background: '#d4af37' }}></div>
            <span style={{ color: '#d4af37', letterSpacing: '3px', fontSize: '0.9rem', fontWeight: 'bold' }}>
              PREMIUM PORTFOLIO
            </span>
          </div>

          <h1 style={{ 
            fontSize: 'clamp(3rem, 5vw, 5.5rem)', 
            color: 'white', 
            lineHeight: 1.1, 
            fontWeight: 800,
            marginBottom: '30px'
          }}>
            CAPTURING <br/>
            <span style={{ 
              color: 'transparent', 
              WebkitTextStroke: '1px #fff', 
              fontStyle: 'italic'
            }}>
              PERFECTION
            </span>
          </h1>
          
          <p style={{ color: '#aaa', maxWidth: '450px', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '50px' }}>
            Experience photography through a new dimension. We blend technical mastery with artistic vision.
          </p>
          
          <Link to="/gallery">
            <button style={{
                padding: '18px 45px',
                background: '#d4af37',
                border: 'none',
                color: '#000',
                fontSize: '1rem',
                fontWeight: 'bold',
                letterSpacing: '1px',
                cursor: 'pointer',
                borderRadius: '2px', // Sharp edges for modern look
                boxShadow: '0 10px 30px rgba(212, 175, 55, 0.2)'
            }}>
              VIEW WORK
            </button>
          </Link>
        </motion.div>
      </div>

      {/* --- RIGHT SIDE: PENTAGON 3D ROTATION --- */}
      <div style={{ 
        flex: '1.2', 
        height: '100%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        perspective: '2000px' // Local perspective
      }}>
        <div style={{ 
          width: '300px', 
          height: '450px', 
          position: 'relative', 
          transformStyle: 'preserve-3d' 
        }}>
          {/* The Spinning Container */}
          <motion.div
            animate={controls}
            style={{
              width: '100%',
              height: '100%',
              position: 'absolute',
              transformStyle: 'preserve-3d',
            }}
          >
            {pentagonSlides.map((slide, index) => (
              <div
                key={index}
                style={{
                  position: 'absolute',
                  width: `${cardWidth}px`,
                  height: '100%',
                  left: 0,
                  top: 0,
                  // PENTAGON MATH: Rotate Y by 72deg increments, then push out by 'radius'
                  transform: `rotateY(${index * anglePerSide}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'visible', // Visible from back to see "inside" effect
                }}
              >
                {/* Image Card */}
                <div style={{
                  width: '100%', 
                  height: '100%',
                  background: '#000',
                  border: '1px solid rgba(255,255,255,0.2)',
                  overflow: 'hidden',
                  // Optional: Add reflection/gloss
                  boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)'
                }}>
                  <img 
                    src={slide.src} 
                    alt="" 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      opacity: 0.9
                    }} 
                  />
                  
                  {/* Inner Shadow to make it look like a "Box" face */}
                  <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 20px rgba(0,0,0,1)' }}></div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* --- ROTATING BALL INDICATOR --- */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{
          position: 'absolute',
          bottom: '50px',
          right: '50px',
          width: '110px',
          height: '110px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 30,
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(5px)'
        }}
      >
        <div style={{
            position: 'absolute', 
            width: '8px', 
            height: '8px', 
            background: '#d4af37', 
            borderRadius: '50%', 
            top: '10px',
            left: '50%',
            transform: 'translateX(-50%)'
        }}></div>
        <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ opacity: 0.8 }}>
          <defs>
            <path id="textCircle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
          </defs>
          <text fontSize="11" fill="white" letterSpacing="1.5px">
            <textPath xlinkHref="#textCircle">
              SCROLL TO EXPLORE • GALLERY •
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* Floor Reflection Gradient */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, width: '100%', height: '20%',
        background: 'linear-gradient(to top, #050505 20%, transparent 100%)',
        zIndex: 10,
        pointerEvents: 'none'
      }} />

    </section>
  );
}

export default Hero;