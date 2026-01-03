import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  gallery_wedding_data,
  gallery_haldi_data,
  gallery_reception_data,
  gallery_birthday_data,
  gallery_prewedding_data
} from '../data';
import CategoryTabs from '../components/CategoryTabs';
import GalleryGrid from '../components/GalleryGrid';
import Lightbox from '../components/Lightbox';

function Gallery() {
  const categories = [
    { id: 'wedding', name: 'Wedding', data: gallery_wedding_data, count: gallery_wedding_data.length },
    { id: 'haldi', name: 'Haldi', data: gallery_haldi_data, count: gallery_haldi_data.length },
    { id: 'reception', name: 'Reception', data: gallery_reception_data, count: gallery_reception_data.length },
    { id: 'birthday', name: 'Birthday', data: gallery_birthday_data, count: gallery_birthday_data.length },
    { id: 'pre-wedding', name: 'Pre-Wedding', data: gallery_prewedding_data, count: gallery_prewedding_data.length }
  ];

  const [activeCategory, setActiveCategory] = useState('wedding');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const currentCategoryData = categories.find(cat => cat.id === activeCategory)?.data || [];

  const filteredData = currentCategoryData.filter(item =>
    item.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentCategory = categories.find(cat => cat.id === activeCategory);

  const handleImageClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="gallery-page">
      <motion.div
        className="gallery-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Gallery</h1>
        <p>Explore our collection of captured memories</p>
      </motion.div>

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={() => {
          setActiveCategory(arguments[0]);
          setSearchTerm('');
        }}
      />

      <motion.div
        className="gallery-controls"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="gallery-search">
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="gallery-stats">
          <motion.span
            className="stat-item"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
          >
            Total: {currentCategoryData.length}
          </motion.span>
          <motion.span
            className="stat-item"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
          >
            Showing: {filteredData.length}
          </motion.span>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="gallery-content"
        >
          {filteredData.length > 0 ? (
            <GalleryGrid images={filteredData} onImageClick={(idx) => {
              const actualIndex = currentCategoryData.findIndex(img => img.id === filteredData[idx].id);
              setLightboxIndex(actualIndex);
              setLightboxOpen(true);
            }} />
          ) : (
            <motion.div
              className="no-results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p>No images found matching "{searchTerm}"</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {lightboxOpen && (
        <Lightbox
          images={currentCategoryData}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

export default Gallery;
