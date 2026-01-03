import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

function GalleryGrid({ images, onImageClick }) {
  // Staggered animation for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Slower stagger for drama
        delayChildren: 0.2
      }
    }
  };

  return (
    <div style={{ padding: '0 20px' }}>
        {/* CSS Columns for Masonry Layout (Pinterest Style) */}
        <motion.div
            className="gallery-masonry"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            style={{
                columnCount: 3, // Default for desktop
                columnGap: '20px',
            }}
        >
            {images.map((image, idx) => (
                <GalleryItem 
                    key={image.id || idx} 
                    image={image} 
                    index={idx} 
                    onClick={() => onImageClick(idx)} 
                />
            ))}
        </motion.div>

        {/* Responsive Styles (You can move this to your CSS file) */}
        <style>{`
            .gallery-masonry {
                column-count: 3;
            }
            @media (max-width: 1024px) {
                .gallery-masonry { column-count: 2; }
            }
            @media (max-width: 600px) {
                .gallery-masonry { column-count: 1; }
            }
            .gallery-item-wrapper {
                break-inside: avoid;
                margin-bottom: 20px;
            }
        `}</style>
    </div>
  );
}

// Separate Component for individual item animations
function GalleryItem({ image, index, onClick }) {
    const [isHovered, setIsHovered] = useState(false);

    const itemVariants = {
        hidden: { 
            opacity: 0, 
            y: 50, 
            scale: 0.9, 
            filter: "blur(10px)" // Blur effect on entry
        },
        visible: { 
            opacity: 1, 
            y: 0, 
            scale: 1, 
            filter: "blur(0px)",
            transition: { type: "spring", stiffness: 50, damping: 20 }
        }
    };

    return (
        <motion.div
            variants={itemVariants}
            className="gallery-item-wrapper"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
            style={{ cursor: 'pointer', position: 'relative' }}
        >
            <div style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '4px', // Slight radius, not too round
                border: '1px solid rgba(255,255,255,0.15)', // Premium border
                background: '#000'
            }}>
                
                {/* 1. The Image (Scales & Rotates on Hover) */}
                <motion.img 
                    src={image.src} 
                    alt={image.title}
                    loading="lazy"
                    animate={{ 
                        scale: isHovered ? 1.1 : 1,
                        rotate: isHovered ? 1 : 0, // Subtle organic rotation
                        filter: isHovered ? "brightness(0.7)" : "brightness(1)"
                    }}
                    transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }} // Smooth cubic-bezier
                    style={{ width: '100%', display: 'block' }}
                />

                {/* 2. The Glass Overlay (Slides up) */}
                <motion.div
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ 
                        y: isHovered ? "0%" : "100%", 
                        opacity: isHovered ? 1 : 0 
                    }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                    style={{
                        position: 'absolute',
                        bottom: 0, left: 0, right: 0,
                        padding: '25px',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        alignItems: 'flex-start'
                    }}
                >
                    {/* Decorative Line */}
                    <motion.div 
                        animate={{ width: isHovered ? "40px" : "0px" }}
                        style={{ height: '2px', background: '#d4af37', marginBottom: '10px' }} 
                    />

                    <h3 style={{ 
                        margin: 0, 
                        color: 'white', 
                        fontSize: '1.2rem', 
                        fontFamily: 'serif',
                        fontWeight: '400',
                        letterSpacing: '0.5px'
                    }}>
                        {image.title || "Untitled Capture"}
                    </h3>
                    
                    <p style={{ 
                        margin: '5px 0 0 0', 
                        color: '#bbb', 
                        fontSize: '0.8rem', 
                        textTransform: 'uppercase', 
                        letterSpacing: '2px' 
                    }}>
                        View Project
                    </p>
                </motion.div>

                {/* 3. Center "Open" Icon (Fade In) */}
                <motion.div
                    animate={{ 
                        opacity: isHovered ? 1 : 0, 
                        scale: isHovered ? 1 : 0.5 
                    }}
                    style={{
                        position: 'absolute',
                        top: '50%', left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '50px', height: '50px',
                        borderRadius: '50%',
                        border: '1px solid rgba(255,255,255,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        backdropFilter: 'blur(5px)',
                        pointerEvents: 'none' // Let clicks pass through
                    }}
                >
                    <span style={{ color: 'white', fontSize: '24px', fontWeight: '100' }}>+</span>
                </motion.div>

            </div>
        </motion.div>
    );
}

export default GalleryGrid;