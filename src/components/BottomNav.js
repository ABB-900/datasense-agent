import { useNavigate, useLocation } from 'react-router-dom';
import { Home, BarChart3, Upload, MessageCircle, User, Sparkles } from 'lucide-react';
import { useState } from 'react';

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [hoverIndex, setHoverIndex] = useState(null);

  const items = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/insights', icon: BarChart3, label: 'Insights' },
    { path: '/upload', icon: Upload, label: '', isCenter: true },
    { path: '/chat', icon: MessageCircle, label: 'Chat' },
    { path: '/profile', icon: User, label: 'You' },
  ];

  return (
    <>
      {/* Ambient glow behind center button */}
      <div style={{
        position: 'fixed',
        bottom: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 70,
        height: 70,
        borderRadius: 35,
        background: 'radial-gradient(circle, rgba(127,119,221,0.4), transparent)',
        filter: 'blur(15px)',
        zIndex: 98,
      }} />

      <div style={{
        position: 'fixed',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 32px)',
        maxWidth: 380,
        background: 'rgba(10, 10, 20, 0.85)',
        backdropFilter: 'blur(25px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 40,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '6px 12px',
        zIndex: 99,
        boxShadow: '0 15px 35px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)',
      }}>
        {items.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          const isHovered = hoverIndex === idx;

          if (item.isCenter) {
            return (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                onMouseEnter={() => setHoverIndex(idx)}
                onMouseLeave={() => setHoverIndex(null)}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  background: 'linear-gradient(135deg, #7F77DD, #534AB7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: -32,
                  cursor: 'pointer',
                  transform: isHovered ? 'scale(1.08) rotate(5deg)' : 'scale(1)',
                  transition: 'all 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1)',
                  boxShadow: isActive ? '0 0 20px rgba(127,119,221,0.6)' : '0 8px 20px rgba(0,0,0,0.3)',
                }}
              >
                <Upload size={24} color="#fff" />
                {isHovered && (
                  <div style={{
                    position: 'absolute',
                    bottom: -30,
                    background: 'rgba(0,0,0,0.8)',
                    padding: '4px 10px',
                    borderRadius: 20,
                    fontSize: 10,
                    color: '#fff',
                    whiteSpace: 'nowrap',
                  }}>Upload</div>
                )}
              </div>
            );
          }

          return (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              onMouseEnter={() => setHoverIndex(idx)}
              onMouseLeave={() => setHoverIndex(null)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                flex: 1,
                cursor: 'pointer',
                padding: '8px 0',
                borderRadius: 30,
                transition: 'all 0.2s ease',
                transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                opacity: isActive ? 1 : 0.5,
              }}
            >
              {isActive && (
                <div style={{
                  position: 'absolute',
                  top: -2,
                  width: 4,
                  height: 4,
                  borderRadius: 2,
                  background: '#7F77DD',
                  boxShadow: '0 0 8px #7F77DD',
                }} />
              )}
              <Icon 
                size={20} 
                color={isActive ? '#7F77DD' : '#666'} 
                strokeWidth={isActive ? 2 : 1.5}
              />
              <span style={{ 
                fontSize: 10, 
                color: isActive ? '#7F77DD' : '#666',
                fontWeight: isActive ? 500 : 400,
              }}>{item.label}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default BottomNav;