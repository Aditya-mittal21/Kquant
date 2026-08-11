import { motion } from 'framer-motion';
import { Sigma, LineChart, BrainCircuit } from 'lucide-react';

const Domains = () => {
  const domains = [
    {
      title: "Quantitative Finance",
      desc: "Delving into algorithmic trading, statistical arbitrage, and financial modeling to conquer the markets.",
      icon: <LineChart className="domain-icon" strokeWidth={2.5} />
    },
    {
      title: "Mathematics",
      desc: "Exploring advanced stochastic calculus, linear algebra, and probability theory to build robust models.",
      icon: <Sigma className="domain-icon" strokeWidth={2.5} />
    },
    {
      title: "Puzzles & Logic",
      desc: "Sharpening critical thinking through complex brain teasers and competitive problem-solving.",
      icon: <BrainCircuit className="domain-icon" strokeWidth={2.5} />
    }
  ];

  return (
    <section className="domains-section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Our <span className="highlight-bg" style={{ transform: 'rotate(2deg)'}}>Domains</span>
      </motion.h2>
      
      <div className="domains-grid">
        {domains.map((domain, index) => (
          <motion.div 
            key={index}
            className="domain-card brutal-box"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="domain-icon-wrapper">
              {domain.icon}
            </div>
            <h3 className="domain-title">{domain.title}</h3>
            <p className="domain-desc">{domain.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Domains;
