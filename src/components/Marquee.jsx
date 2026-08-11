import { Code2, Calculator, TrendingUp, Sigma } from 'lucide-react';

const Marquee = () => {
  return (
    <div className="marquee-container">
      <div className="marquee-content">
        <span className="marquee-item">CODE <Code2 className="marquee-icon" size={48} strokeWidth={3} /></span>
        <span className="marquee-item">CALCULATE <Calculator className="marquee-icon" size={48} strokeWidth={3} /></span>
        <span className="marquee-item">CAPITALIZE <TrendingUp className="marquee-icon" size={48} strokeWidth={3} /></span>
        <span className="marquee-item">QUANT CLUB <Sigma className="marquee-icon" size={48} strokeWidth={3} /></span>
        {/* Duplicate for infinite effect */}
        <span className="marquee-item">CODE <Code2 className="marquee-icon" size={48} strokeWidth={3} /></span>
        <span className="marquee-item">CALCULATE <Calculator className="marquee-icon" size={48} strokeWidth={3} /></span>
        <span className="marquee-item">CAPITALIZE <TrendingUp className="marquee-icon" size={48} strokeWidth={3} /></span>
        <span className="marquee-item">QUANT CLUB <Sigma className="marquee-icon" size={48} strokeWidth={3} /></span>
      </div>
    </div>
  );
};

export default Marquee;
