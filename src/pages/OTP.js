import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MailCheck, Check, ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';

function OTP() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputs = [useRef(), useRef(), useRef(), useRef()];

  useEffect(() => {
    let timer;
    if (countdown > 0 && !canResend) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [countdown, canResend]);

  const handleChange = (val, idx) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[idx] = val;
    setOtp(newOtp);
    if (val && idx < 3) inputs[idx + 1].current.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputs[idx - 1].current.focus();
    }
  };

  const handleVerify = () => {
    if (otp.join('').length < 4) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
      setTimeout(() => navigate('/'), 1500);
    }, 1500);
  };

  const handleResend = () => {
    if (!canResend) return;
    setCountdown(30);
    setCanResend(false);
    // Reset OTP boxes
    setOtp(['', '', '', '']);
    inputs[0].current.focus();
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
          onClick={() => navigate(-1)}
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
          <span style={{ fontSize: '12px', color: '#888' }}>Back</span>
        </button>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: verified ? 'rgba(29,158,117,0.2)' : 'rgba(127,119,221,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            transition: 'all 0.3s ease',
          }}>
            {verified ? (
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(29,158,117,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Check size={28} color="#1D9E75" />
              </div>
            ) : (
              <MailCheck size={32} color="#7F77DD" />
            )}
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#fff', marginBottom: '8px' }}>
            {verified ? 'Verified Successfully!' : 'Check your email'}
          </h1>
          <p style={{ color: '#666', fontSize: '13px' }}>
            {verified ? 'Redirecting to app...' : 'OTP sent to your email address'}
          </p>
        </div>

        {/* OTP Input Section */}
        {!verified && (
          <>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ color: '#888', fontSize: '12px', marginBottom: '10px', display: 'block', textAlign: 'center' }}>Enter 4-digit OTP</label>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                {otp.map((val, idx) => (
                  <input
                    key={idx}
                    ref={inputs[idx]}
                    value={val}
                    onChange={e => handleChange(e.target.value, idx)}
                    onKeyDown={e => handleKeyDown(e, idx)}
                    maxLength={1}
                    style={{
                      width: '60px',
                      height: '60px',
                      textAlign: 'center',
                      fontSize: '24px',
                      fontWeight: '600',
                      background: val ? 'rgba(127,119,221,0.2)' : 'rgba(255,255,255,0.05)',
                      border: val ? '1px solid #7F77DD' : '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '16px',
                      color: '#fff',
                      outline: 'none',
                      transition: 'all 0.2s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Verify Button */}
            <button
              onClick={handleVerify}
              disabled={loading || otp.join('').length < 4}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #7F77DD, #534AB7)',
                border: 'none',
                borderRadius: '20px',
                padding: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: (loading || otp.join('').length < 4) ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                opacity: (loading || otp.join('').length < 4) ? 0.5 : 1,
              }}
            >
              {loading ? (
                <div style={{ width: '18px', height: '18px', border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
              ) : (
                <Check size={18} color="#fff" />
              )}
              <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{loading ? 'Verifying...' : 'Verify OTP'}</span>
            </button>
          </>
        )}

        {/* Success animation */}
        {verified && (
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(29,158,117,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              animation: 'pulse 0.5s ease',
            }}>
              <Check size={40} color="#1D9E75" />
            </div>
          </div>
        )}

        {/* Resend Section */}
        {!verified && (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            {canResend ? (
              <button
                onClick={handleResend}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#7F77DD',
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  margin: '0 auto',
                }}
              >
                <RefreshCw size={12} />
                Resend OTP
              </button>
            ) : (
              <span style={{ color: '#666', fontSize: '12px' }}>
                Resend OTP in <span style={{ color: '#7F77DD' }}>{countdown}s</span>
              </span>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0% { transform: scale(0.8); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default OTP;