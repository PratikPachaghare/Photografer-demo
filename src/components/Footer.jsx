import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="footer-content">
        <motion.div
          className="footer-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 variants={itemVariants}>PhotoArt Studio</motion.h3>
          <motion.p variants={itemVariants}>
            Capturing timeless moments with cinematic artistry and professional expertise.
          </motion.p>
          <motion.div className="footer-social" variants={itemVariants}>
            <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Pinterest</a>
            <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="footer-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h4 variants={itemVariants}>Navigation</motion.h4>
          <motion.ul variants={containerVariants} className="footer-links">
            <motion.li variants={itemVariants}>
              <Link to="/">Home</Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/gallery">Gallery</Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/about">About</Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/contact">Contact</Link>
            </motion.li>
          </motion.ul>
        </motion.div>

        <motion.div
          className="footer-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h4 variants={itemVariants}>Categories</motion.h4>
          <motion.ul variants={containerVariants} className="footer-links">
            <motion.li variants={itemVariants}>
              <Link to="/gallery">Wedding</Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/gallery">Pre-Wedding</Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/gallery">Events</Link>
            </motion.li>
            <motion.li variants={itemVariants}>
              <Link to="/gallery">Portraits</Link>
            </motion.li>
          </motion.ul>
        </motion.div>

        <motion.div
          className="footer-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h4 variants={itemVariants}>Contact</motion.h4>
          <motion.div variants={containerVariants} className="footer-contact">
            <motion.p variants={itemVariants}>
              Email: hello@photoartstudio.com
            </motion.p>
            <motion.p variants={itemVariants}>
              Phone: +1 (555) 123-4567
            </motion.p>
            <motion.p variants={itemVariants}>
              Location: New York, NY
            </motion.p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <p>&copy; {currentYear} PhotoArt Studio. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </motion.div>
    </motion.footer>
  );
}

export default Footer;
