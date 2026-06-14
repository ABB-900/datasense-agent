import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Briefcase, Bell, LogOut, 
  Database, Clock, Sparkles, ChevronRight, Shield, Trophy, HelpCircle,
  Edit2, Save, X, CheckCircle
} from 'lucide-react';

function Profile() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [hoverStat, setHoverStat] = useState(null);
  const [hoverSetting, setHoverSetting] = useState(null);
  
  const [userData, setUserData] = useState({
    name: localStorage.getItem('userName') || 'Abbas Chaki',
    email: localStorage.getItem('userEmail') || 'abbas@email.com',
    avatar: (localStorage.getItem('userName') || 'AC').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
  });
  
  const [editedName, setEditedName] = useState(userData.name);
  
  const [stats, setStats] = useState({
    filesAnalyzed: 0,
    totalInsights: 0,
    hoursSaved: 0
  });

  useEffect(() => {
    const savedHistory = localStorage.getItem('analysisHistory');
    if (savedHistory) {
      try {
        const history = JSON.parse(savedHistory);
        const filesCount = history.length;
        let totalInsightsCount = 0;
        
        history.forEach(file => {
          if (file.takeaways) totalInsightsCount += file.takeaways.length;
          else if (file.ai_insights) totalInsightsCount += 1;
        });
        
        setStats({
          filesAnalyzed: filesCount,
          totalInsights: totalInsightsCount,
          hoursSaved: Math.floor(filesCount * 0.5)
        });
      } catch(e) {
        console.error('Error loading stats', e);
      }
    }
  }, []);

  const handleSaveProfile = () => {
    setUserData(prev => ({
      ...prev,
      name: editedName,
      avatar: editedName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }));
    localStorage.setItem('userName', editedName);
    setEditMode(false);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleSignOut = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      localStorage.clear();
      window.location.href = '/login';
    }
  };

  const openLink = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div style={{ paddingBottom: '100px', minHeight: '100vh', background: '#0a0a14' }}>
      
      {/* Animated Background */}
      <div style={{
        position: 'fixed',
        top: '10%',
        left: '-20%',
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(127,119,221,0.08), transparent)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
        animation: 'float 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'fixed',
        bottom: '20%',
        right: '-15%',
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(29,158,117,0.06), transparent)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
        animation: 'float 6s ease-in-out infinite reverse',
      }} />

      {/* Header */}
      <div style={{
        padding: '20px 20px 8px',
        position: 'sticky',
        top: 0,
        background: 'rgba(10,10,20,0.8)',
        backdropFilter: 'blur(20px)',
        zIndex: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ fontSize: '24px', fontWeight: '700', background: 'linear-gradient(135deg, #fff, #CECBF6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Profile</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {editMode ? (
            <>
              <button onClick={handleSaveProfile} style={{ background: 'rgba(29,158,117,0.2)', border: '1px solid rgba(29,158,117,0.3)', borderRadius: '30px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <Save size={14} color="#1D9E75" />
                <span style={{ fontSize: '11px', color: '#1D9E75' }}>Save</span>
              </button>
              <button onClick={() => setEditMode(false)} style={{ background: 'rgba(216,90,48,0.2)', border: '1px solid rgba(216,90,48,0.3)', borderRadius: '30px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <X size={14} color="#D85A30" />
                <span style={{ fontSize: '11px', color: '#D85A30' }}>Cancel</span>
              </button>
            </>
          ) : (
            <button onClick={() => setEditMode(true)} style={{ background: 'rgba(127,119,221,0.2)', border: '1px solid rgba(127,119,221,0.3)', borderRadius: '30px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <Edit2 size={14} color="#7F77DD" />
              <span style={{ fontSize: '11px', color: '#7F77DD' }}>Edit</span>
            </button>
          )}
        </div>
      </div>

      {/* Toast */}
      {showSaveSuccess && (
        <div style={{
          position: 'fixed',
          top: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(29,158,117,0.9)',
          backdropFilter: 'blur(10px)',
          padding: '8px 16px',
          borderRadius: '30px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          zIndex: 100,
          animation: 'slideDown 0.3s ease',
        }}>
          <CheckCircle size={16} color="#fff" />
          <span style={{ fontSize: '12px', color: '#fff' }}>Profile updated!</span>
        </div>
      )}

      {/* Profile Card */}
      <div style={{
        margin: '16px 20px',
        background: 'linear-gradient(135deg, rgba(83,74,183,0.15), rgba(15,15,26,0.6))',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(127,119,221,0.3)',
        borderRadius: '32px',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(127,119,221,0.2), transparent)',
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', position: 'relative', zIndex: 2 }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '28px',
            background: 'linear-gradient(135deg, #7F77DD, #534AB7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 30px rgba(83,74,183,0.3)',
          }}>
            <span style={{ fontSize: '28px', fontWeight: '700', color: '#fff' }}>{userData.avatar}</span>
          </div>
          <div style={{ flex: 1 }}>
            {editMode ? (
              <>
                <input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  placeholder="Full Name"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(127,119,221,0.3)', borderRadius: '12px', padding: '10px 12px', color: '#fff', fontSize: '14px', width: '100%', marginBottom: '12px', outline: 'none' }}
                />
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  opacity: 0.6,
                }}>
                  <Mail size={16} color="#888" />
                  <span style={{ color: '#888', fontSize: '13px' }}>{userData.email}</span>
                  <span style={{ marginLeft: 'auto', fontSize: '10px', color: '#555' }}>(cannot change)</span>
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#fff' }}>{userData.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <Mail size={12} color="#888" />
                  <span style={{ fontSize: '12px', color: '#888' }}>{userData.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                  <Briefcase size={12} color="#888" />
                  <span style={{ fontSize: '12px', color: '#888' }}>Data Analyst | AI Enthusiast</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ margin: '0 20px 20px' }}>
        <div style={{ fontSize: '11px', color: '#888', marginBottom: '12px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Statistics</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {[
            { label: 'Files Analyzed', value: stats.filesAnalyzed, icon: Database, color: '#7F77DD', detail: 'Total files uploaded' },
            { label: 'Total Insights', value: stats.totalInsights, icon: Sparkles, color: '#1D9E75', detail: 'AI generated insights' },
            { label: 'Hours Saved', value: `~${stats.hoursSaved}`, icon: Clock, color: '#D85A30', detail: 'Estimated time saved' },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoverStat(idx)}
                onMouseLeave={() => setHoverStat(null)}
                style={{
                  background: hoverStat === idx ? `linear-gradient(135deg, ${stat.color}15, rgba(15,15,26,0.8))` : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${hoverStat === idx ? `${stat.color}40` : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: '20px',
                  padding: '14px 8px',
                  textAlign: 'center',
                  transition: 'all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1)',
                  transform: hoverStat === idx ? 'translateY(-4px) scale(1.02)' : 'translateY(0)',
                }}
              >
                <Icon size={20} color={stat.color} style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '22px', fontWeight: '700', color: '#fff' }}>{stat.value}</div>
                <div style={{ fontSize: '10px', color: '#666' }}>{stat.label}</div>
                {hoverStat === idx && (
                  <div style={{ fontSize: '9px', color: stat.color, marginTop: '6px' }}>{stat.detail}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Settings */}
      <div style={{ margin: '0 20px 20px' }}>
        <div style={{ fontSize: '11px', color: '#888', marginBottom: '12px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Settings</div>
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', overflow: 'hidden' }}>
          
          {/* Notifications Toggle */}
          <div 
            onClick={() => {
              setNotifications(!notifications);
              alert(notifications ? 'Notifications disabled' : 'Notifications enabled');
            }}
            onMouseEnter={() => setHoverSetting(0)}
            onMouseLeave={() => setHoverSetting(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', background: hoverSetting === 0 ? 'rgba(127,119,221,0.08)' : 'transparent', transition: 'all 0.2s ease' }}
          >
            <Bell size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>Notifications</span>
            <div style={{ width: '44px', height: '24px', borderRadius: '14px', background: notifications ? '#534AB7' : 'rgba(255,255,255,0.2)', position: 'relative' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '10px', background: '#fff', position: 'absolute', top: '2px', left: notifications ? '22px' : '2px', transition: 'all 0.2s ease' }} />
            </div>
          </div>

          {/* Privacy & Security */}
          <div 
            onClick={() => navigate('/privacy-security')}
            onMouseEnter={() => setHoverSetting(1)}
            onMouseLeave={() => setHoverSetting(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', background: hoverSetting === 1 ? 'rgba(127,119,221,0.08)' : 'transparent' }}
          >
            <Shield size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>Privacy & Security</span>
            <ChevronRight size={14} color="#444" />
          </div>

          {/* Achievements */}
          <div 
            onClick={() => navigate('/achievements')}
            onMouseEnter={() => setHoverSetting(2)}
            onMouseLeave={() => setHoverSetting(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer', background: hoverSetting === 2 ? 'rgba(127,119,221,0.08)' : 'transparent' }}
          >
            <Trophy size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>Achievements</span>
            <ChevronRight size={14} color="#444" />
          </div>

          {/* Help & Support */}
          <div 
            onClick={() => navigate('/help-support')}
            onMouseEnter={() => setHoverSetting(3)}
            onMouseLeave={() => setHoverSetting(null)}
            style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 18px', cursor: 'pointer', background: hoverSetting === 3 ? 'rgba(127,119,221,0.08)' : 'transparent' }}
          >
            <HelpCircle size={18} color="#7F77DD" />
            <span style={{ flex: 1, fontSize: '13px', color: '#ddd' }}>Help & Support</span>
            <ChevronRight size={14} color="#444" />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div style={{ margin: '0 20px 24px' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '16px 18px', display: 'flex', justifyContent: 'space-around' }}>
          <div onClick={() => openLink('https://github.com/ABB-900')} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <span style={{ fontSize: '16px' }}>🐙</span>
            <span style={{ fontSize: '12px', color: '#888' }}>GitHub</span>
          </div>
          <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.1)' }} />
          <div onClick={() => openLink('https://www.linkedin.com/in/abbas-chaki')} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <span style={{ fontSize: '16px' }}>🔗</span>
            <span style={{ fontSize: '12px', color: '#888' }}>LinkedIn</span>
          </div>
          <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.1)' }} />
          <div onClick={handleSignOut} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <LogOut size={18} color="#D85A30" />
            <span style={{ fontSize: '12px', color: '#D85A30' }}>Sign Out</span>
          </div>
        </div>
      </div>

      {/* Version Info */}
      <div style={{ textAlign: 'center', padding: '0 20px 20px' }}>
        <span style={{ fontSize: '10px', color: '#444' }}>DataSense Agent v2.0 — AI Data Analytics Platform</span>
        <div style={{ fontSize: '9px', color: '#333', marginTop: '4px' }}>Powered by Microsoft Foundry IQ</div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default Profile;