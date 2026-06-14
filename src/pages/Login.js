import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles, ArrowRight } from 'lucide-react';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    
    setError('');
    setLoading(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userName', data.user?.name || email.split('@')[0]);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('token', data.token);
        // Force hard reload to avoid 🚫 issue
        window.location.replace('/');
      } else {
        setError(data.detail || data.message || 'Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Cannot connect to server. Please make sure backend is running on port 8000');
    } finally {
      setLoading(false);
    }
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
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #7F77DD, #534AB7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 10px 25px rgba(83,74,183,0.4)',
          }}>
            <Sparkles size={32} color="#fff" />
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', background: 'linear-gradient(135deg, #fff, #CECBF6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '8px' }}>Welcome back</h1>
          <p style={{ color: '#666', fontSize: '13px' }}>Sign in to DataSense Agent</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ color: '#888', fontSize: '12px', marginBottom: '6px', display: 'block' }}>Email</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${error && !email ? 'rgba(216,90,48,0.5)' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '16px',
              padding: '12px 16px',
            }}>
              <Mail size={18} color="#7F77DD" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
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
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ color: '#888', fontSize: '12px', marginBottom: '6px', display: 'block' }}>Password</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${error && !password ? 'rgba(216,90,48,0.5)' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '16px',
              padding: '12px 16px',
            }}>
              <Lock size={18} color="#7F77DD" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  fontSize: '14px',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {showPass ? <EyeOff size={18} color="#888" /> : <Eye size={18} color="#888" />}
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'right', marginBottom: '24px' }}>
            <button
              type="button"
              onClick={() => navigate('/forgot-password')}
              style={{ background: 'none', border: 'none', color: '#7F77DD', fontSize: '12px', cursor: 'pointer' }}
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <div style={{
              background: 'rgba(216,90,48,0.15)',
              border: '1px solid rgba(216,90,48,0.3)',
              borderRadius: '12px',
              padding: '10px',
              marginBottom: '16px',
              textAlign: 'center',
            }}>
              <span style={{ color: '#D85A30', fontSize: '12px' }}>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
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
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              opacity: loading ? 0.7 : 1,
            }}
            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { if (!loading) e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            {loading ? (
              <div style={{ width: '18px', height: '18px', border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            ) : (
              <LogIn size={18} color="#fff" />
            )}
            <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{loading ? 'Signing in...' : 'Sign In'}</span>
            <ArrowRight size={16} color="#fff" />
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '24px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ color: '#555', fontSize: '11px' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
        </div>

        <button
          style={{
            width: '100%',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            cursor: 'pointer',
          }}
        >
          <span style={{ fontSize: '18px', fontWeight: '500' }}>G</span>
          <span style={{ color: '#aaa', fontSize: '13px' }}>Continue with Google</span>
        </button>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <span style={{ color: '#666', fontSize: '12px' }}>Don't have an account? </span>
          <button
            onClick={() => navigate('/signup')}
            style={{ background: 'none', border: 'none', color: '#7F77DD', fontSize: '12px', cursor: 'pointer' }}
          >
            Sign up
          </button>
        </div>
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

export default Login;