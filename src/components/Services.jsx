import { motion } from 'framer-motion';

const services = [
  { title: "Wedding", desc: "Capturing love in its purest form." },
  { title: "Portrait", desc: "Focusing on the soul behind the face." },
  { title: "Commercial", desc: "Elevating brands through visual storytelling." },
  { title: "Fashion", desc: "Style, elegance, and attitude combined." }
];

function Services() {
  return (
    <section style={{ padding: '100px 5%', background: '#0a0a0a' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, backgroundColor: '#111' }}
            style={{
              padding: '40px',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '2px',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            <h3 style={{ fontSize: '2rem', marginBottom: '10px', color: '#d4af37' }}>0{index + 1}.</h3>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>{service.title}</h2>
            <p style={{ color: '#888', lineHeight: '1.6' }}>{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Services;