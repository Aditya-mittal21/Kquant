import { motion } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ zIndex: 10 }}
      >
        <div style={{ marginBottom: '2rem' }}>
          <span className="brutal-badge">KAMAND QUANT CLUB</span>
        </div>
        <h1 className="hero-title">
          Code. Calculate.<br/>
          <span className="highlight-bg">Capitalize.</span>
        </h1>
        <p className="hero-subtitle">
          Where mathematics meets markets — explore quant research, trading strategies, and financial algorithms from IIT Mandi.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="brutal-button" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}>
            Explore Blogs <ArrowRight size={24} />
          </button>
          
          <button className="brutal-button" style={{ background: '#ffffff' }}>
            Join Us <Activity size={24} />
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
