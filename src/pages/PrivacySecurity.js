import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, Eye, Database } from 'lucide-react';

function PrivacySecurity() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a14', paddingBottom: '100px' }}>
      <div style={{ padding: '20px 20px 12px', position: 'sticky', top: 0, background: 'rgba(10,10,20,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="#aaa" />
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#fff' }}>Privacy & Security</h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <Shield size={24} color="#7F77DD" />
            <h2 style={{ color: '#fff', fontSize: '18px' }}>Data Protection</h2>
          </div>
          <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.6', marginBottom: '20px' }}>
            Your data is stored locally in your browser's localStorage. 
            We do not collect or share your personal information with third parties.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <Lock size={24} color="#1D9E75" />
            <h2 style={{ color: '#fff', fontSize: '18px' }}>Data Encryption</h2>
          </div>
          <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.6', marginBottom: '20px' }}>
            All data is encrypted using browser's native encryption. 
            Your uploaded files and chat history are only accessible by you.
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <Eye size={24} color="#D85A30" />
            <h2 style={{ color: '#fff', fontSize: '18px' }}>Data Visibility</h2>
          </div>
          <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.6' }}>
            Your data is private and not shared with any external services.
            All analysis is done locally on your device.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PrivacySecurity;