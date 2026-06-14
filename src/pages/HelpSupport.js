import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HelpCircle, Mail, MessageCircle, FileText, BookOpen } from 'lucide-react';

function HelpSupport() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a14', paddingBottom: '100px' }}>
      <div style={{ padding: '20px 20px 12px', position: 'sticky', top: 0, background: 'rgba(10,10,20,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="#aaa" />
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#fff' }}>Help & Support</h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', overflow: 'hidden' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}>
            <BookOpen size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>Getting Started Guide</span>
            <span style={{ color: '#444' }}>›</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}>
            <FileText size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>FAQ</span>
            <span style={{ color: '#444' }}>›</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}>
            <MessageCircle size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>Community Forum</span>
            <span style={{ color: '#444' }}>›</span>
          </div>
          
          <div 
            onClick={() => window.open('mailto:support@datasense.com')}
            style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px', cursor: 'pointer' }}
          >
            <Mail size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>Email Support</span>
            <span style={{ color: '#7F77DD', fontSize: '12px' }}>support@datasense.com</span>
          </div>
        </div>

        <div style={{ marginTop: '20px', padding: '16px', background: 'rgba(127,119,221,0.05)', borderRadius: '16px', textAlign: 'center' }}>
          <HelpCircle size={20} color="#7F77DD" style={{ marginBottom: '8px' }} />
          <p style={{ color: '#888', fontSize: '12px' }}>Need immediate help?</p>
          <p style={{ color: '#7F77DD', fontSize: '11px', marginTop: '4px' }}>Check our documentation or join Discord community</p>
        </div>
      </div>
    </div>
  );
}

export default HelpSupport;