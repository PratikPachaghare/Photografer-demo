import { motion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function HorizontalScroll({ items, onItemClick }) {
  const scrollContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scroll = () => {
      container.scrollLeft += 1;
      if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
        container.scrollLeft = 0;
      }
    };

    const interval = setInterval(scroll, 50);
    return () => clearInterval(interval);
  }, []);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="horizontal-scroll-container"
      ref={scrollContainerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {[...items, ...items].map((item, idx) => (
        <motion.div
          key={idx}
          className="scroll-item"
          whileHover={{ scale: 1.05, y: -10 }}
          onClick={() => onItemClick(idx % items.length)}
        >
          <div className="scroll-item-inner">
            <img src={item.src} alt={item.title} loading="lazy" />
            <motion.div className="scroll-overlay">
              {item.title && <h4>{item.title}</h4>}
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default HorizontalScroll;
