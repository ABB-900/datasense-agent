import { useNavigate } from 'react-router-dom';
import { Upload, Send, Sparkles, Bell, Database, ChevronRight, FileText, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { triggerNotification } from '../utils/notifications';

function Home() {
  const navigate = useNavigate();
  const [hoverChip, setHoverChip] = useState(null);
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [recentFiles, setRecentFiles] = useState([]);
  const [hoverDelete, setHoverDelete] = useState(null);
  const fileInputRef = useRef(null);

  const chips = ['Show top products', 'Find outliers', 'Monthly summary', 'Missing values?'];

  useEffect(() => {
    loadRecentFiles();
  }, []);

  const loadRecentFiles = () => {
    const savedHistory = localStorage.getItem('analysisHistory');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setRecentFiles(parsed.slice(0, 5));
      } catch (e) {
        console.error('Error parsing history', e);
      }
    }
  };

  const saveToHistory = (analysis) => {
    const savedHistory = localStorage.getItem('analysisHistory');
    let history = [];
    if (savedHistory) {
      try {
        history = JSON.parse(savedHistory);
      } catch (e) {
        console.error('Error parsing history', e);
      }
    }
    
    history = [analysis, ...history.filter(item => item.filename !== analysis.filename)];
    history = history.slice(0, 15);
    
    localStorage.setItem('analysisHistory', JSON.stringify(history));
    setRecentFiles(history.slice(0, 5));
  };

  const deleteFileFromHistory = (filename, e) => {
    e.stopPropagation();
    
    const confirmed = window.confirm(`Are you sure you want to delete "${filename}"?\n\nThis will permanently remove all insights and chat history for this file.`);
    
    if (!confirmed) return;
    
    const savedHistory = localStorage.getItem('analysisHistory');
    if (savedHistory) {
      try {
        let history = JSON.parse(savedHistory);
        const newHistory = history.filter(item => item.filename !== filename);
        localStorage.setItem('analysisHistory', JSON.stringify(newHistory));
        
        const lastAnalysis = localStorage.getItem('lastAnalysis');
        if (lastAnalysis) {
          const last = JSON.parse(lastAnalysis);
          if (last.filename === filename) {
            localStorage.removeItem('lastAnalysis');
            localStorage.removeItem('pendingChatMessage');
          }
        }
        
        setRecentFiles(newHistory.slice(0, 5));
        
        // 🔔 Notification: File deleted
        triggerNotification('File Deleted', `"${filename}" removed from history`, 'delete');
        
      } catch (e) {
        console.error('Error deleting file', e);
      }
    }
  };

  const uploadFileToBackend = async (file, userMessage = '') => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status}`);
      }

      const data = await response.json();
      
      data.timestamp = new Date().toISOString();
      data.fileSize = file.size;
      
      localStorage.setItem('lastAnalysis', JSON.stringify(data));
      saveToHistory(data);
      
      if (userMessage) {
        localStorage.setItem('pendingChatMessage', userMessage);
      }
      
      // 🔔 Notification: Analysis complete
      triggerNotification('Analysis Ready', `Insights generated for ${data.filename}`, 'analysis', '/insights');
      
      return data;
    } catch (err) {
      console.error('Upload error:', err);
      throw err;
    }
  };

  const handleFileUpload = async (file, withMessage = false) => {
    if (!file) return;
    
    setIsUploading(true);
    
    try {
      const userMessage = withMessage ? message : '';
      const analysis = await uploadFileToBackend(file, userMessage);
      
      if (withMessage && userMessage) {
        navigate('/chat');
      } else {
        navigate('/insights');
      }
    } catch (error) {
      console.error('Upload failed:', error);
      // 🔔 Notification: Upload error
      triggerNotification('Upload Failed', 'Backend server not responding. Please check if server is running on port 8000', 'error');
    } finally {
      setIsUploading(false);
      setSelectedFile(null);
      setMessage('');
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.pdf'))) {
      setSelectedFile(file);
      // 🔔 Notification: File selected (optional)
      triggerNotification('File Selected', `${file.name} ready to upload`, 'success');
    } else {
      // 🔔 Notification: Invalid file type
      triggerNotification('Invalid File', 'Please upload CSV, Excel, or PDF files only', 'warning');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.pdf'))) {
      setSelectedFile(file);
      triggerNotification('File Selected', `${file.name} ready to upload`, 'success');
    } else {
      triggerNotification('Invalid File', 'Please upload CSV, Excel, or PDF files only', 'warning');
    }
  };

  const handleChipClick = (chip) => {
    setMessage(chip);
  };

  const getFileIcon = (filename) => {
    if (filename.endsWith('.csv')) return '📊';
    if (filename.endsWith('.xlsx') || filename.endsWith('.xls')) return '📈';
    if (filename.endsWith('.pdf')) return '📄';
    return '📁';
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (timestamp) => {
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
    <div style={{ paddingBottom: '100px' }}>
      
      {/* Animated Background Orbs */}
      <div style={{
        position: 'fixed',
        top: '20%',
        right: '-10%',
        width: 250,
        height: 250,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(127,119,221,0.15), transparent)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />
      <div style={{
        position: 'fixed',
        bottom: '30%',
        left: '-15%',
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(29,158,117,0.08), transparent)',
        filter: 'blur(40px)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 20px 12px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #7F77DD, #534AB7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(83,74,183,0.3)',
          }}>
            <Sparkles size={22} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: '20px', fontWeight: '700', background: 'linear-gradient(135deg, #fff, #CECBF6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>DataSense</div>
            <div style={{ fontSize: '10px', color: '#7F77DD', letterSpacing: '0.5px' }}>AI Data Analytics Agent</div>
          </div>
        </div>
        <div 
          onClick={() => navigate('/notifications')}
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
          }}
        >
          <Bell size={18} color="#888" />
        </div>
      </div>

      {/* Welcome Badge */}
      <div style={{ padding: '0 20px', marginBottom: '20px', position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(127,119,221,0.15)',
          border: '1px solid rgba(127,119,221,0.3)',
          borderRadius: '40px',
          padding: '6px 14px',
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '4px', background: '#1D9E75', boxShadow: '0 0 8px #1D9E75' }} />
          <span style={{ fontSize: '12px', color: '#CECBF6' }}>Ready to analyze, Abbas</span>
        </div>
      </div>

      {/* Selected File Indicator */}
      {selectedFile && (
        <div style={{
          margin: '0 20px 12px',
          padding: '8px 12px',
          background: 'rgba(29,158,117,0.15)',
          border: '1px solid rgba(29,158,117,0.3)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={14} color="#1D9E75" />
            <span style={{ fontSize: '12px', color: '#ddd' }}>{selectedFile.name}</span>
            <span style={{ fontSize: '10px', color: '#666' }}>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
          </div>
          <button
            onClick={() => setSelectedFile(null)}
            style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '16px' }}
          >✕</button>
        </div>
      )}

      {/* Hero Input Card */}
      <div style={{
        margin: '0 20px 20px',
        background: 'rgba(15,15,26,0.7)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${selectedFile ? 'rgba(29,158,117,0.4)' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: '28px',
        padding: '18px',
        boxShadow: '0 20px 35px -15px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '12px',
            background: selectedFile ? 'rgba(29,158,117,0.2)' : 'rgba(127,119,221,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Sparkles size={18} color={selectedFile ? '#1D9E75' : '#7F77DD'} />
          </div>
          <input
            type="text"
            placeholder={selectedFile ? "Type a message about your file..." : "Ask anything about your data..."}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
            }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{
              flex: 1,
              background: selectedFile ? 'rgba(29,158,117,0.2)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${selectedFile ? 'rgba(29,158,117,0.4)' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: '16px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              color: selectedFile ? '#1D9E75' : '#ccc',
              fontSize: '13px',
              fontWeight: '500',
            }}
          >
            <Upload size={16} />
            {selectedFile ? 'File Selected' : 'Upload file'}
          </button>
          
          <button
            onClick={() => {
              if (selectedFile) {
                handleFileUpload(selectedFile, message.trim().length > 0);
              } else if (message.trim()) {
                navigate('/chat');
              }
            }}
            disabled={isUploading}
            style={{
              flex: 1,
              background: (selectedFile || message.trim()) ? 'linear-gradient(135deg, #7F77DD, #534AB7)' : 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '16px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: (selectedFile || message.trim()) ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s ease',
              color: '#fff',
              fontSize: '13px',
              fontWeight: '600',
              boxShadow: (selectedFile || message.trim()) ? '0 4px 15px rgba(83,74,183,0.3)' : 'none',
              opacity: isUploading ? 0.7 : 1,
            }}
          >
            {isUploading ? (
              <div style={{ width: '16px', height: '16px', border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            ) : (
              <Send size={16} />
            )}
            {isUploading ? 'Analyzing...' : (selectedFile ? (message.trim() ? 'Analyze & Chat' : 'Analyze') : 'Send')}
          </button>
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xlsx,.xls,.pdf"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </div>

      {/* Chips Section */}
      <div style={{ padding: '0 20px', marginBottom: '24px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
          {chips.map((chip, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoverChip(idx)}
              onMouseLeave={() => setHoverChip(null)}
              onClick={() => handleChipClick(chip)}
              style={{
                background: hoverChip === idx ? 'rgba(127,119,221,0.2)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${hoverChip === idx ? 'rgba(127,119,221,0.5)' : 'rgba(255,255,255,0.08)'}`,
                borderRadius: '30px',
                padding: '8px 18px',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <span style={{ color: hoverChip === idx ? '#7F77DD' : '#aaa', fontSize: '12px', fontWeight: 500 }}>{chip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Features 3D Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', margin: '0 20px 24px', position: 'relative', zIndex: 2 }}>
        {[
          { icon: '⚡', label: 'AI Powered', desc: 'Multi-step reasoning', color: '#7F77DD', action: '/insights' },
          { icon: '📊', label: 'Auto Charts', desc: 'Interactive viz', color: '#1D9E75', action: '/insights' },
          { icon: '💬', label: 'Chat Mode', desc: 'Ask anything', color: '#D85A30', action: '/chat' },
        ].map((feature, idx) => (
          <div
            key={idx}
            onClick={() => navigate(feature.action)}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              padding: '14px 10px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = `rgba(${feature.color === '#7F77DD' ? '127,119,221' : feature.color === '#1D9E75' ? '29,158,117' : '216,90,48'}, 0.1)`; e.currentTarget.style.transform = 'translateY(-5px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>{feature.icon}</div>
            <div style={{ fontSize: '12px', fontWeight: '600', color: '#fff', marginBottom: '4px' }}>{feature.label}</div>
            <div style={{ fontSize: '9px', color: '#666' }}>{feature.desc}</div>
          </div>
        ))}
      </div>

      {/* Recent Files Section with DELETE button */}
      <div style={{ padding: '0 20px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={14} color="#7F77DD" />
            <span style={{ fontSize: '11px', color: '#888', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Recent Uploads</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }} onClick={() => navigate('/profile')}>
            <span style={{ fontSize: '11px', color: '#7F77DD' }}>View all</span>
            <ChevronRight size={14} color="#7F77DD" />
          </div>
        </div>
        
        {recentFiles.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '20px',
          }}>
            <span style={{ fontSize: '32px', display: 'block', marginBottom: '12px' }}>📁</span>
            <p style={{ fontSize: '13px', color: '#888' }}>No files uploaded yet</p>
            <p style={{ fontSize: '11px', color: '#555' }}>Upload a CSV, Excel, or PDF file to get started</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {recentFiles.map((file, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '18px',
                  padding: '12px 16px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(127,119,221,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
              >
                <div 
                  onClick={() => {
                    localStorage.setItem('lastAnalysis', JSON.stringify(file));
                    navigate('/insights');
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1 }}
                >
                  <div style={{ fontSize: '24px' }}>{getFileIcon(file.filename)}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: '500', color: '#fff' }}>{file.filename}</div>
                    <div style={{ fontSize: '10px', color: '#666', display: 'flex', gap: '12px', marginTop: '4px' }}>
                      <span>{file.rows || 0} rows</span>
                      <span>•</span>
                      <span>{formatFileSize(file.fileSize)}</span>
                      <span>•</span>
                      <span>{formatDate(file.timestamp)}</span>
                    </div>
                  </div>
                </div>
                
                <div
                  onClick={(e) => deleteFileFromHistory(file.filename, e)}
                  onMouseEnter={() => setHoverDelete(idx)}
                  onMouseLeave={() => setHoverDelete(null)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '16px',
                    background: hoverDelete === idx ? 'rgba(216,90,48,0.2)' : 'rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Trash2 size={16} color={hoverDelete === idx ? '#D85A30' : '#888'} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Home;