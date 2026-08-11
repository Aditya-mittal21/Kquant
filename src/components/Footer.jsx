import { Mail, MapPin, MessageCircle, Globe, Sigma } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto 4rem auto' }}>
      <div className="brutal-box" style={{ padding: '3rem', background: '#ffffff', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        {/* Top Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
          
          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'var(--accent-color)', padding: '0.5rem', border: '3px solid #000', borderRadius: '4px', boxShadow: '3px 3px 0px #000' }}>
                <Sigma size={32} />
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: '900', fontFamily: 'var(--font-heading)' }}>KAMAND QUANT</span>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontWeight: '500' }}>
              Bridging the gap between financial theory and practical implementation through cutting-edge algorithms, machine learning, and quantitative analysis.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ border: '3px solid #000', padding: '0.25rem', boxShadow: '3px 3px 0px #000', background: '#fff', borderRadius: '4px' }}><Mail size={20} /></div>
                <span style={{ fontWeight: '700', fontFamily: 'var(--font-heading)' }}>quantclub@iitmandi.ac.in</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ border: '3px solid #000', padding: '0.25rem', boxShadow: '3px 3px 0px #000', background: '#fff', borderRadius: '4px' }}><MapPin size={20} /></div>
                <span style={{ fontWeight: '700', fontFamily: 'var(--font-heading)' }}>IIT Mandi, Himachal Pradesh</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', textTransform: 'capitalize' }}>Content</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Blog</a></li>
                <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Whitepapers</a></li>
                <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Docs</a></li>
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', textTransform: 'capitalize' }}>About</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Our Team</a></li>
                <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Contact Us</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider 1 - Socials */}
        <div style={{ borderTop: '4px solid #000', paddingTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <a href="#" className="brutal-button" style={{ padding: '0.5rem', background: '#fff', borderRadius: '4px', minWidth: 'auto' }}>
            <MessageCircle size={24} />
          </a>
          <a href="#" className="brutal-button" style={{ padding: '0.5rem', background: '#fff', borderRadius: '4px', minWidth: 'auto' }}>
            <Globe size={24} />
          </a>
        </div>
        
        {/* Divider 2 & Copyright */}
        <div style={{ borderTop: '4px solid #000', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Copyright © {new Date().getFullYear()} Kamand Quant Club IIT Mandi. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
