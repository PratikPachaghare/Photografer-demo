import { motion } from 'framer-motion';

function About() {
  return (
    <div className="about-page">
      <motion.div
        className="about-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          About Us
        </motion.h1>
      </motion.div>

      <div className="about-content">
        <motion.div
          className="about-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Our Story</h2>
          <p>
            Welcome to PhotoArt Studio, where we transform fleeting moments into timeless memories.
            With over a decade of experience in wedding and event photography, our passion lies in
            capturing the authentic emotions and beautiful details that make your special day unique.
          </p>
          <p>
            We believe that every couple has a unique love story, and our mission is to tell yours
            through stunning visual narratives that you'll cherish for generations to come.
          </p>
        </motion.div>

        <motion.div
          className="about-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Our Approach</h2>
          <p>
            We combine artistic vision with technical expertise to create photography that is both
            beautiful and meaningful. Our style is a blend of documentary and fine art photography,
            capturing candid moments while also crafting stunning portraits.
          </p>
          <p>
            From the intimate moments to the grand celebrations, we're there to document every
            precious second with creativity, professionalism, and heart.
          </p>
        </motion.div>

        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="stat">
            <motion.h3
              initial={{ scale: 0.5 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              500+
            </motion.h3>
            <p>Weddings Captured</p>
          </div>
          <div className="stat">
            <motion.h3
              initial={{ scale: 0.5 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            >
              15+
            </motion.h3>
            <p>Years Experience</p>
          </div>
          <div className="stat">
            <motion.h3
              initial={{ scale: 0.5 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            >
              1000+
            </motion.h3>
            <p>Happy Clients</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
