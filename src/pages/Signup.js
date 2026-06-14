import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, UserPlus, Sparkles, ArrowRight } from 'lucide-react';

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getPasswordStrength = () => {
    if (!password) return { score: 0, text: '', color: '#555' };
    if (password.length < 6) return { score: 1, text: 'Weak', color: '#D85A30' };
    if (password.length < 10) return { score: 2, text: 'Medium', color: '#EF9F27' };
    return { score: 3, text: 'Strong', color: '#1D9E75' };
  };

  const strength = getPasswordStrength();

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError('Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setError('');
    setLoading(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        // Save user data and go directly to home page (no OTP)
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        window.location.href = '/';
      } else {
        setError(data.detail || data.message || 'Registration failed. Email may already exist.');
      }
    } catch (error) {
      console.error('Signup error:', error);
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
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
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
          <h1 style={{ fontSize: '28px', fontWeight: '700', background: 'linear-gradient(135deg, #fff, #CECBF6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '8px' }}>Create account</h1>
          <p style={{ color: '#666', fontSize: '13px' }}>Start analyzing your data</p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ color: '#888', fontSize: '12px', marginBottom: '6px', display: 'block' }}>Full Name</label>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${error && !name ? 'rgba(216,90,48,0.5)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '16px',
            padding: '12px 16px',
          }}>
            <User size={18} color="#7F77DD" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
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

        <div style={{ marginBottom: '16px' }}>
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

        <div style={{ marginBottom: '8px' }}>
          <label style={{ color: '#888', fontSize: '12px', marginBottom: '6px', display: 'block' }}>Password</label>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid rgba(255,255,255,0.08)`,
            borderRadius: '16px',
            padding: '12px 16px',
          }}>
            <Lock size={18} color="#7F77DD" />
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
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

        {password && (
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{
                  flex: 1,
                  height: '3px',
                  borderRadius: '3px',
                  background: strength.score >= i ? strength.color : 'rgba(255,255,255,0.1)',
                }} />
              ))}
            </div>
            <span style={{ fontSize: '10px', color: strength.color }}>{strength.text}</span>
          </div>
        )}

        <div style={{ marginBottom: '20px' }}>
          <label style={{ color: '#888', fontSize: '12px', marginBottom: '6px', display: 'block' }}>Confirm Password</label>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${confirmPassword && password !== confirmPassword ? 'rgba(216,90,48,0.5)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '16px',
            padding: '12px 16px',
          }}>
            <Lock size={18} color="#7F77DD" />
            <input
              type={showConfirmPass ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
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
              onClick={() => setShowConfirmPass(!showConfirmPass)}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              {showConfirmPass ? <EyeOff size={18} color="#888" /> : <Eye size={18} color="#888" />}
            </button>
          </div>
          {confirmPassword && password !== confirmPassword && (
            <div style={{ marginTop: '6px', fontSize: '10px', color: '#D85A30' }}>
              Passwords do not match
            </div>
          )}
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
          onClick={handleSignup}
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
        >
          {loading ? (
            <div style={{ width: '18px', height: '18px', border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          ) : (
            <UserPlus size={18} color="#fff" />
          )}
          <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{loading ? 'Creating account...' : 'Create Account'}</span>
          <ArrowRight size={16} color="#fff" />
        </button>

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
          <span style={{ color: '#666', fontSize: '12px' }}>Already have an account? </span>
          <button
            onClick={() => navigate('/login')}
            style={{ background: 'none', border: 'none', color: '#7F77DD', fontSize: '12px', cursor: 'pointer' }}
          >
            Sign in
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

export default Signup;