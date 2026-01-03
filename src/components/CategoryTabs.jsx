import { motion } from 'framer-motion';

function CategoryTabs({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="category-tabs">
      {categories.map((category) => (
        <motion.button
          key={category.id}
          className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
          onClick={() => onCategoryChange(category.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {category.name}
          {activeCategory === category.id && (
            <motion.div
              className="category-tab-underline"
              layoutId="underline"
              initial={false}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}

export default CategoryTabs;
