import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <button 
        className="brutal-box"
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          width: '100%', 
          padding: '1.5rem 2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          backgroundColor: '#16a34a', // Dark green like the screenshot
          color: 'white',
          textAlign: 'left',
          cursor: 'pointer',
          zIndex: 2,
          position: 'relative'
        }}
      >
        <span style={{ fontSize: '1.2rem', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -20 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -20 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ 
              padding: '2rem 2rem 1.5rem', 
              backgroundColor: '#fff', 
              border: '4px solid #000',
              borderTop: 'none',
              marginTop: '-10px',
              borderRadius: '0 0 8px 8px',
              boxShadow: '6px 6px 0px #000',
              marginBottom: '6px'
            }}>
              <p style={{ color: 'var(--text-muted)', fontWeight: '500', lineHeight: '1.6' }}>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "What is Kamand Quant Club?", a: "Kamand Quant Club is the premier student-run organization at IIT Mandi dedicated to quantitative finance, algorithmic trading, and data-driven market analysis." },
    { q: "Do I need a background in finance to join?", a: "Not at all! We welcome students from all backgrounds. A strong foundation in mathematics, logic, or coding is a great starting point, and we'll teach you the rest." },
    { q: "What topics do your blogs cover?", a: "We cover stochastic calculus, machine learning for finance, statistical arbitrage, and deep dives into competitive puzzle-solving strategies." },
    { q: "How can I get involved or collaborate?", a: "Keep an eye on our recruitment drives at the beginning of each semester, or drop us an email if you have an interesting project or research idea." }
  ];

  return (
    <section style={{ padding: '6rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '3rem', textTransform: 'none' }}>Frequently asked questions</h2>
      <div>
        {faqs.map((faq, idx) => (
          <FAQItem key={idx} question={faq.q} answer={faq.a} />
        ))}
      </div>
    </section>
  );
};

export default FAQ;
