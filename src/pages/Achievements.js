import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, TrendingUp, Upload, MessageCircle, BarChart3 } from 'lucide-react';

function Achievements() {
  const navigate = useNavigate();
  
  const achievements = [
    { icon: Upload, label: 'First Upload', description: 'Upload your first file', completed: localStorage.getItem('analysisHistory')?.length > 0 },
    { icon: BarChart3, label: 'Data Explorer', description: 'Analyze 5 different files', completed: (JSON.parse(localStorage.getItem('analysisHistory') || '[]')).length >= 5 },
    { icon: MessageCircle, label: 'Chat Master', description: 'Ask 10 questions in chat', completed: false },
    { icon: TrendingUp, label: 'Insight Hunter', description: 'Generate 50 insights', completed: false },
    { icon: Award, label: 'Hackathon Finalist', description: 'Participate in Agents League', completed: true },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a14', paddingBottom: '100px' }}>
      <div style={{ padding: '20px 20px 12px', position: 'sticky', top: 0, background: 'rgba(10,10,20,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <ArrowLeft size={20} color="#aaa" />
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#fff' }}>Achievements</h1>
      </div>

      <div style={{ padding: '20px' }}>
        {achievements.map((ach, idx) => {
          const Icon = ach.icon;
          return (
            <div key={idx} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              background: ach.completed ? 'rgba(29,158,117,0.1)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${ach.completed ? 'rgba(29,158,117,0.3)' : 'rgba(255,255,255,0.06)'}`,
              borderRadius: '20px',
              padding: '16px',
              marginBottom: '12px',
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '16px',
                background: ach.completed ? 'rgba(29,158,117,0.2)' : 'rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Icon size={24} color={ach.completed ? '#1D9E75' : '#666'} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: ach.completed ? '#1D9E75' : '#fff' }}>{ach.label}</div>
                <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>{ach.description}</div>
              </div>
              {ach.completed && (
                <div style={{ fontSize: '20px' }}>✅</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Achievements;