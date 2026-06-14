import { useState, useEffect } from 'react';
import { Bell, CheckCircle, AlertCircle, Trash2, Sparkles, MessageCircle, X, ArrowLeft, Database, Settings, User, Home as HomeIcon, Upload, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Notifications() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
    
    window.addEventListener('storage', loadNotifications);
    return () => window.removeEventListener('storage', loadNotifications);
  }, []);

  const loadNotifications = () => {
    const saved = localStorage.getItem('appNotifications');
    if (saved) {
      try {
        setNotifications(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading notifications', e);
      }
    }
  };

  const deleteNotification = (id, e) => {
    e.stopPropagation();
    const updated = notifications.filter(n => n.id !== id);
    setNotifications(updated);
    localStorage.setItem('appNotifications', JSON.stringify(updated));
  };

  const clearAllNotifications = () => {
    if (notifications.length === 0) return;
    if (window.confirm('Clear all notifications?')) {
      setNotifications([]);
      localStorage.setItem('appNotifications', JSON.stringify([]));
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle size={18} color="#1D9E75" />;
      case 'error': return <AlertCircle size={18} color="#D85A30" />;
      case 'analysis': return <Sparkles size={18} color="#7F77DD" />;
      case 'chat': return <MessageCircle size={18} color="#D85A30" />;
      case 'delete': return <Trash2 size={18} color="#D85A30" />;
      case 'warning': return <AlertCircle size={18} color="#EF9F27" />;
      default: return <Bell size={18} color="#7F77DD" />;
    }
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'success': return 'rgba(29,158,117,0.1)';
      case 'error': return 'rgba(216,90,48,0.1)';
      case 'analysis': return 'rgba(127,119,221,0.1)';
      case 'chat': return 'rgba(216,90,48,0.1)';
      case 'delete': return 'rgba(216,90,48,0.1)';
      case 'warning': return 'rgba(239,159,39,0.1)';
      default: return 'rgba(127,119,221,0.1)';
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'success': return '#1D9E75';
      case 'error': return '#D85A30';
      case 'analysis': return '#7F77DD';
      case 'chat': return '#D85A30';
      case 'delete': return '#D85A30';
      case 'warning': return '#EF9F27';
      default: return '#7F77DD';
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      
      {/* Animated Background */}
      <div style={{
        position: 'fixed',
        top: '10%',
        right: '-15%',
        width: 250,
        height: 250,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(127,119,221,0.08), transparent)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'fixed',
        bottom: '20%',
        left: '-10%',
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(29,158,117,0.06), transparent)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />

      {/* Header with Back Button */}
      <div style={{
        padding: '20px 20px 12px',
        position: 'sticky',
        top: 0,
        background: 'rgba(10,10,20,0.9)',
        backdropFilter: 'blur(20px)',
        zIndex: 10,
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Back Button */}
            <div 
              onClick={() => navigate(-1)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(127,119,221,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
            >
              <ArrowLeft size={18} color="#aaa" />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                background: 'rgba(127,119,221,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Bell size={18} color="#7F77DD" />
              </div>
              <div>
                <div style={{ fontSize: '20px', fontWeight: '700', background: 'linear-gradient(135deg, #fff, #CECBF6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Notifications</div>
                <div style={{ fontSize: '11px', color: '#888' }}>
                  {notifications.length === 0 ? 'No notifications' : `${notifications.length} notification${notifications.length !== 1 ? 's' : ''}`}
                </div>
              </div>
            </div>
          </div>
          
          {notifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              style={{
                background: 'rgba(216,90,48,0.2)',
                border: '1px solid rgba(216,90,48,0.3)',
                borderRadius: '30px',
                padding: '6px 14px',
                fontSize: '11px',
                color: '#D85A30',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(216,90,48,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(216,90,48,0.2)'; }}
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '120px',
          textAlign: 'center',
        }}>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50px',
            background: 'rgba(255,255,255,0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <Bell size={48} color="#444" />
          </div>
          <p style={{ fontSize: '16px', color: '#888', marginBottom: '8px' }}>No notifications yet</p>
          <p style={{ fontSize: '12px', color: '#555' }}>Upload a file or analyze data to see notifications</p>
          
          {/* Quick Actions */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button
              onClick={() => navigate('/upload')}
              style={{
                background: 'rgba(127,119,221,0.2)',
                border: '1px solid rgba(127,119,221,0.3)',
                borderRadius: '30px',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
            >
              <Upload size={14} color="#7F77DD" />
              <span style={{ fontSize: '12px', color: '#7F77DD' }}>Upload File</span>
            </button>
            <button
              onClick={() => navigate('/insights')}
              style={{
                background: 'rgba(29,158,117,0.2)',
                border: '1px solid rgba(29,158,117,0.3)',
                borderRadius: '30px',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
            >
              <BarChart3 size={14} color="#1D9E75" />
              <span style={{ fontSize: '12px', color: '#1D9E75' }}>View Insights</span>
            </button>
          </div>
        </div>
      ) : (
        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                if (notif.link) {
                  navigate(notif.link);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                background: getBgColor(notif.type),
                border: `1px solid ${getBorderColor(notif.type)}30`,
                borderRadius: '18px',
                padding: '14px 16px',
                cursor: notif.link ? 'pointer' : 'default',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '20px',
                background: `${getBorderColor(notif.type)}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {getIcon(notif.type)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '500', color: '#fff' }}>{notif.title}</div>
                <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>{notif.message}</div>
                <div style={{ fontSize: '9px', color: '#555', marginTop: '4px' }}>{formatTime(notif.timestamp)}</div>
              </div>
              <button
                onClick={(e) => deleteNotification(notif.id, e)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#555',
                  cursor: 'pointer',
                  padding: '5px',
                  borderRadius: '10px',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Info Box */}
      <div style={{ margin: '20px', padding: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px' }}>
        <div style={{ fontSize: '11px', color: '#7F77DD', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Bell size={12} />
          <span>What triggers notifications?</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle size={10} color="#1D9E75" />
            <span style={{ fontSize: '10px', color: '#888' }}>File uploaded</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={10} color="#7F77DD" />
            <span style={{ fontSize: '10px', color: '#888' }}>Analysis complete</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageCircle size={10} color="#D85A30" />
            <span style={{ fontSize: '10px', color: '#888' }}>Chat response</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trash2 size={10} color="#D85A30" />
            <span style={{ fontSize: '10px', color: '#888' }}>File deleted</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={10} color="#EF9F27" />
            <span style={{ fontSize: '10px', color: '#888' }}>Invalid file type</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={10} color="#D85A30" />
            <span style={{ fontSize: '10px', color: '#888' }}>Upload error</span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '20px' }} />
    </div>
  );
}

export default Notifications;