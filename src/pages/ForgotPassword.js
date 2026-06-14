import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Send, ArrowLeft, LockOpen, Sparkles, CheckCircle } from 'lucide-react';

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSend = () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      // Save email for OTP page
      localStorage.setItem('resetEmail', email);
      setTimeout(() => navigate('/otp'), 1500);
    }, 1500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 20% 30%, #0a0a1a, #020208)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Animated floating particles */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '-10%',
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(127,119,221,0.15), transparent)',
        filter: 'blur(40px)',
        animation: 'float 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '-10%',
        width: 250,
        height: 250,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(29,158,117,0.1), transparent)',
        filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite reverse',
      }} />
      
      <div style={{
        background: 'rgba(15, 15, 26, 0.8)',
        backdropFilter: 'blur(25px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '48px',
        padding: '40px 32px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
      }}>
        {/* Back button */}
        <button
          onClick={() => navigate('/login')}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: 'none',
            borderRadius: '30px',
            padding: '8px 12px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={14} color="#888" />
          <span style={{ fontSize: '12px', color: '#888' }}>Back to login</span>
        </button>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '20px',
            background: 'rgba(216,90,48,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <LockOpen size={32} color="#D85A30" />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#fff', marginBottom: '8px' }}>Reset password</h1>
          <p style={{ color: '#666', fontSize: '13px' }}>Enter your email to get OTP</p>
        </div>

        {/* Email input */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ color: '#888', fontSize: '12px', marginBottom: '6px', display: 'block' }}>Email address</label>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${error ? 'rgba(216,90,48,0.5)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '16px',
            padding: '12px 16px',
          }}>
            <Mail size={18} color="#7F77DD" />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="Enter your email address"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontSize: '14px',
              }}
            />
          </div>
          {error && (
            <div style={{ marginTop: '6px', fontSize: '11px', color: '#D85A30' }}>
              {error}
            </div>
          )}
        </div>

        {/* Success message */}
        {sent && (
          <div style={{
            background: 'rgba(29,158,117,0.15)',
            border: '1px solid rgba(29,158,117,0.3)',
            borderRadius: '12px',
            padding: '12px',
            marginBottom: '20px',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}>
            <CheckCircle size={16} color="#1D9E75" />
            <span style={{ color: '#1D9E75', fontSize: '12px' }}>OTP sent! Redirecting...</span>
          </div>
        )}

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={loading || sent}
          style={{
            width: '100%',
            background: sent ? '#1D9E75' : 'linear-gradient(135deg, #7F77DD, #534AB7)',
            border: 'none',
            borderRadius: '20px',
            padding: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: (loading || sent) ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            opacity: (loading || sent) ? 0.7 : 1,
          }}
          onMouseEnter={(e) => { if (!loading && !sent) e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { if (!loading && !sent) e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          {loading ? (
            <div style={{ width: '18px', height: '18px', border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          ) : (
            <Send size={18} color="#fff" />
          )}
          <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>
            {loading ? 'Sending...' : sent ? 'OTP Sent!' : 'Send OTP'}
          </span>
        </button>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}

export default ForgotPassword;