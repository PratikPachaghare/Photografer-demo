import { motion } from 'framer-motion';

function Testimonials() {
  return (
    <section style={{ padding: '120px 20px', background: '#0f0f0f', textAlign: 'center', color: 'white' }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span style={{ color: '#d4af37', letterSpacing: '3px', fontSize: '0.9rem' }}>TESTIMONIALS</span>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', margin: '30px auto', maxWidth: '800px', lineHeight: '1.2' }}>
          "They didn't just take photos; they bottled up our memories. The cinematic feel is unlike anything else."
        </h2>
        <div style={{ marginTop: '40px' }}>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Sarah & James</p>
          <p style={{ color: '#666' }}>Wedding Collection, 2024</p>
        </div>
      </motion.div>
    </section>
  );
}

export default Testimonials;