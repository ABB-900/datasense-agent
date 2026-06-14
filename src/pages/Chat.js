import { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, MessageCircle, Bot, User, ArrowLeft, Trash2, Database, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Chat() {
  const navigate = useNavigate();
  const [recentFiles, setRecentFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [actualData, setActualData] = useState([]);
  const [hoverFile, setHoverFile] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadRecentFiles();
  }, []);

  const loadRecentFiles = () => {
    const savedHistory = localStorage.getItem('analysisHistory');
    if (savedHistory) {
      try {
        const history = JSON.parse(savedHistory);
        setRecentFiles(history.slice(0, 20));
      } catch (e) {
        console.error('Error loading history', e);
      }
    }
  };

  const loadFileChat = (fileData) => {
    setSelectedFile(fileData);
    
    // Load chat history for this file
    const chatKey = `chat_history_${fileData.filename}`;
    const savedChat = localStorage.getItem(chatKey);
    
    if (savedChat) {
      try {
        setMessages(JSON.parse(savedChat));
      } catch (e) {
        setDefaultMessages(fileData);
      }
    } else {
      setDefaultMessages(fileData);
    }
    
    // Load actual data
    if (fileData.sample_data && fileData.sample_data.length > 0) {
      const columns = fileData.column_names || [];
      const realData = fileData.sample_data.map(row => {
        const obj = {};
        columns.forEach((col, idx) => {
          obj[col] = row[idx];
        });
        return obj;
      });
      setActualData(realData);
    } else {
      // Generate mock data
      const rowCount = fileData.rows || 100;
      const columns = fileData.column_names || ['NO', 'NAME', 'Work', 'Age', 'Salary'];
      const mockData = [];
      for (let i = 0; i < Math.min(rowCount, 50); i++) {
        const obj = {};
        columns.forEach(col => {
          const colLower = col.toLowerCase();
          if (colLower === 'no' || colLower === 'id') obj[col] = i + 1;
          else if (colLower === 'name') obj[col] = `Employee ${i + 1}`;
          else if (colLower === 'age') obj[col] = 25 + (i % 35);
          else if (colLower === 'salary') obj[col] = 25000 + (i % 75) * 1000;
          else obj[col] = `Value ${i + 1}`;
        });
        mockData.push(obj);
      }
      setActualData(mockData);
    }
  };

  const setDefaultMessages = (fileData) => {
    const welcomeMsg = {
      role: 'agent',
      text: `👋 Hi! I'm your AI Data Analyst for **${fileData.filename}**.\n\n📊 Dataset has **${fileData.rows || 0} rows** and **${fileData.columns || 0} columns**.\n\nTry asking:\n• "Total employees"\n• "Average salary"\n• "Highest paid employees"\n• "List employees"`,
      timestamp: new Date()
    };
    setMessages([welcomeMsg]);
    saveChatHistory([welcomeMsg]);
  };

  const saveChatHistory = (newMessages) => {
    if (selectedFile) {
      const chatKey = `chat_history_${selectedFile.filename}`;
      localStorage.setItem(chatKey, JSON.stringify(newMessages));
    }
  };

  const deleteChat = (fileData, e) => {
    e.stopPropagation();
    if (window.confirm(`Delete chat history for "${fileData.filename}"?`)) {
      const chatKey = `chat_history_${fileData.filename}`;
      localStorage.removeItem(chatKey);
      if (selectedFile?.filename === fileData.filename) {
        setSelectedFile(null);
        setMessages([]);
      }
      loadRecentFiles();
    }
  };

  const goBack = () => {
    setSelectedFile(null);
    setMessages([]);
    setInput('');
  };

  const generateResponse = (question) => {
    const q = question.toLowerCase();
    
    if (actualData.length === 0) {
      return `📁 No data loaded. Please try again.`;
    }
    
    const columns = selectedFile?.column_names || Object.keys(actualData[0] || {});
    
    // Auto detect data type
    const detectDataType = () => {
      const colStr = columns.join(' ').toLowerCase();
      if (colStr.includes('student') || colStr.includes('grade') || colStr.includes('marks') || colStr.includes('class') || colStr.includes('roll')) return 'student';
      if (colStr.includes('salary') || colStr.includes('employee') || colStr.includes('designation') || colStr.includes('department')) return 'employee';
      if (colStr.includes('product') || colStr.includes('price') || colStr.includes('sales') || colStr.includes('revenue')) return 'sales';
      if (colStr.includes('customer') || colStr.includes('order') || colStr.includes('purchase')) return 'customer';
      if (colStr.includes('patient') || colStr.includes('disease') || colStr.includes('doctor')) return 'medical';
      return 'general';
    };
    
    const dataType = detectDataType();
    
    const findCol = (keywords) => {
      for (const kw of keywords) {
        const found = columns.find(c => c.toLowerCase().includes(kw));
        if (found) return found;
      }
      return null;
    };

    // Greetings
    if (q.match(/^(hi|hello|hey|hii|helo|namaste|hola|sup|yo)[\s!]*$/)) {
      const greetings = {
        student: `👋 Hello! I'm your AI Data Analyst!\n\n📚 I can see this is a **Student Dataset** with ${actualData.length} records.\n\nAsk me:\n• "Total students"\n• "Average marks"\n• "Top students"\n• "Pass or fail count"`,
        employee: `👋 Hello! I'm your AI Data Analyst!\n\n👔 I can see this is an **Employee Dataset** with ${actualData.length} records.\n\nAsk me:\n• "Total employees"\n• "Average salary"\n• "Highest paid"\n• "Department wise count"`,
        sales: `👋 Hello! I'm your AI Data Analyst!\n\n📈 I can see this is a **Sales Dataset** with ${actualData.length} records.\n\nAsk me:\n• "Total sales"\n• "Best product"\n• "Average price"\n• "Revenue"`,
        general: `👋 Hello! I'm your AI Data Analyst!\n\n📊 Dataset has **${actualData.length} rows** and **${columns.length} columns**.\n\nColumns: ${columns.slice(0, 5).join(', ')}\n\nAsk me anything about your data!`
      };
      return greetings[dataType] || greetings.general;
    }

    // Total / Count
    if (q.includes('total') || q.includes('how many') || q.includes('count') || q.includes('kitne')) {
      if (dataType === 'student') {
        const nameCol = findCol(['name', 'student']);
        const unique = nameCol ? [...new Set(actualData.map(r => r[nameCol]).filter(v => v))].length : actualData.length;
        return `📚 **Total Students**: ${unique}\n\nDataset has ${actualData.length} total records.`;
      }
      if (dataType === 'employee') {
        const nameCol = findCol(['name', 'employee']);
        const unique = nameCol ? [...new Set(actualData.map(r => r[nameCol]).filter(v => v))].length : actualData.length;
        return `👔 **Total Employees**: ${unique}\n\nDataset has ${actualData.length} total records.`;
      }
      if (dataType === 'sales') {
        return `📈 **Total Records**: ${actualData.length}\n\nSales dataset has ${actualData.length} transactions.`;
      }
      return `📊 **Total Records**: ${actualData.length} rows in your dataset.`;
    }

    // Average
    if (q.includes('average') || q.includes('avg') || q.includes('mean')) {
      const numCols = columns.filter(col => {
        const vals = actualData.map(r => r[col]).filter(v => typeof v === 'number');
        return vals.length > actualData.length * 0.5;
      });
      
      if (numCols.length === 0) return `⚠️ No numeric columns found for average calculation.`;
      
      const results = numCols.slice(0, 3).map(col => {
        const vals = actualData.map(r => r[col]).filter(v => typeof v === 'number');
        const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
        return `• **${col}**: ${avg.toFixed(2)}`;
      });
      
      return `📊 **Averages**\n\n${results.join('\n')}`;
    }

    // Top / Highest
    if (q.includes('top') || q.includes('highest') || q.includes('best') || q.includes('maximum') || q.includes('max')) {
      const numCol = columns.find(col => {
        const vals = actualData.map(r => r[col]).filter(v => typeof v === 'number');
        return vals.length > actualData.length * 0.5;
      });
      const nameCol = findCol(['name', 'student', 'employee', 'product', 'item']);
      
      if (numCol && nameCol) {
        const sorted = [...actualData]
          .filter(r => typeof r[numCol] === 'number')
          .sort((a, b) => b[numCol] - a[numCol])
          .slice(0, 5);
        const label = dataType === 'student' ? '🏆 Top Students' : dataType === 'employee' ? '💰 Highest Paid' : '🏆 Top Records';
        return `${label}\n\n${sorted.map((r, i) => `${i + 1}. ${r[nameCol]} — ${r[numCol]}`).join('\n')}`;
      }
      return `⚠️ Could not find name and numeric columns to rank.`;
    }

    // List / Show
    if (q.includes('list') || q.includes('show') || q.includes('display') || q.includes('dikha')) {
      const nameCol = findCol(['name', 'student', 'employee', 'product', 'customer']);
      if (nameCol) {
        const names = actualData.slice(0, 10).map(r => r[nameCol]).filter(v => v);
        const label = dataType === 'student' ? 'Students' : dataType === 'employee' ? 'Employees' : 'Records';
        return `📋 **${label} List** (first 10)\n\n${names.map((n, i) => `${i + 1}. ${n}`).join('\n')}`;
      }
      return `📋 **Columns**: ${columns.join(', ')}\n\n**First Record**:\n${JSON.stringify(actualData[0], null, 2)}`;
    }

    // Columns / Fields
    if (q.includes('column') || q.includes('field') || q.includes('data type') || q.includes('structure')) {
      return `📋 **Dataset Structure**\n\nTotal Columns: ${columns.length}\n\n${columns.map((c, i) => `${i + 1}. ${c}`).join('\n')}\n\nRows: ${actualData.length}`;
    }

    // Pass / Fail (students)
    if (q.includes('pass') || q.includes('fail')) {
      const marksCol = findCol(['marks', 'score', 'grade', 'percentage', 'total']);
      if (marksCol) {
        const pass = actualData.filter(r => typeof r[marksCol] === 'number' && r[marksCol] >= 40).length;
        const fail = actualData.filter(r => typeof r[marksCol] === 'number' && r[marksCol] < 40).length;
        return `📊 **Pass/Fail Analysis**\n\n✅ Pass: ${pass} students\n❌ Fail: ${fail} students\n\n(Pass mark: 40)`;
      }
    }

    // Summary
    if (q.includes('summary') || q.includes('overview') || q.includes('analyse') || q.includes('analyze')) {
      const numCols = columns.filter(col => {
        const vals = actualData.map(r => r[col]).filter(v => typeof v === 'number');
        return vals.length > 0;
      });
      const typeEmoji = { student: '📚', employee: '👔', sales: '📈', customer: '👥', medical: '🏥', general: '📊' };
      return `${typeEmoji[dataType]} **Dataset Summary**\n\nType: ${dataType.toUpperCase()}\nRows: ${actualData.length}\nColumns: ${columns.length}\nNumeric Columns: ${numCols.length}\n\nColumns: ${columns.join(', ')}`;
    }

    // Default — smart fallback
    const typeHints = {
      student: `• "Total students"\n• "Average marks"\n• "Top students"\n• "Pass fail count"\n• "List students"`,
      employee: `• "Total employees"\n• "Average salary"\n• "Highest paid"\n• "List employees"`,
      sales: `• "Total sales"\n• "Average price"\n• "Best product"\n• "Revenue"`,
      general: `• "Total records"\n• "Show columns"\n• "Summary"\n• "List data"`
    };
    
    return `🤖 I detected a **${dataType.toUpperCase()}** dataset.\n\nTry asking:\n${typeHints[dataType] || typeHints.general}`;
  };  

  const handleSend = async () => {
    if (!input.trim() || !selectedFile) return;

    const userMessage = { role: 'user', text: input, timestamp: new Date() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);
    saveChatHistory(newMessages);

    setTimeout(() => {
      const response = generateResponse(input);
      const finalMessages = [...newMessages, { role: 'agent', text: response, timestamp: new Date() }];
      setMessages(finalMessages);
      saveChatHistory(finalMessages);
      setIsTyping(false);
    }, 500);
  };

const formatTime = (date) => {
  try {
    const d = date instanceof Date ? date : new Date(date);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return '';
  }
};
  // FILE LIST VIEW (No chat selected)
  if (!selectedFile) {
    return (
      <div style={{ paddingBottom: '100px', minHeight: '100vh' }}>
        
        <div style={{
          position: 'fixed',
          top: '10%',
          right: '-20%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(127,119,221,0.08), transparent)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }} />

        {/* Header */}
        <div style={{
          padding: '20px 20px 12px',
          position: 'sticky',
          top: 0,
          background: 'rgba(10,10,20,0.8)',
          backdropFilter: 'blur(20px)',
          zIndex: 10,
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #7F77DD, #534AB7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <MessageCircle size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: '20px', fontWeight: '700', background: 'linear-gradient(135deg, #fff, #CECBF6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Chat with Data</div>
              <div style={{ fontSize: '11px', color: '#888' }}>Select a file to start chatting</div>
            </div>
          </div>
        </div>

        {/* No files message */}
        {recentFiles.length === 0 && (
          <div style={{ textAlign: 'center', paddingTop: '100px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📁</div>
            <p style={{ color: '#888', marginBottom: '8px' }}>No files uploaded yet</p>
            <p style={{ color: '#555', fontSize: '12px' }}>Upload a CSV or Excel file from the Home page</p>
            <button
              onClick={() => navigate('/')}
              style={{
                marginTop: '20px',
                background: 'linear-gradient(135deg, #7F77DD, #534AB7)',
                border: 'none',
                borderRadius: '30px',
                padding: '10px 20px',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              Go to Home
            </button>
          </div>
        )}

        {/* File List */}
        {recentFiles.length > 0 && (
          <div style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Database size={14} color="#7F77DD" />
              <span style={{ fontSize: '11px', color: '#888', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Your Files</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {recentFiles.map((file, idx) => (
                <div
                  key={idx}
                  onClick={() => loadFileChat(file)}
                  onMouseEnter={() => setHoverFile(idx)}
                  onMouseLeave={() => setHoverFile(null)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    background: hoverFile === idx ? 'rgba(127,119,221,0.08)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${hoverFile === idx ? 'rgba(127,119,221,0.2)' : 'rgba(255,255,255,0.06)'}`,
                    borderRadius: '18px',
                    padding: '14px 16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: 'rgba(127,119,221,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                  }}>
                    📊
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: '#fff' }}>{file.filename}</div>
                    <div style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>
                      {file.rows || 0} rows • {file.columns || 0} columns
                    </div>
                  </div>
                  <button
                    onClick={(e) => deleteChat(file, e)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '16px',
                      background: 'rgba(216,90,48,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <Trash2 size={14} color="#D85A30" />
                  </button>
                  <ChevronRight size={16} color="#444" />
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '20px', padding: '12px' }}>
          <span style={{ fontSize: '10px', color: '#333' }}>💡 Tip: Upload files from Home page to chat about them</span>
        </div>
      </div>
    );
  }

  // CHAT VIEW (When file selected)
  return (
    <div style={{ paddingBottom: '80px', position: 'relative', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <div style={{
        position: 'fixed',
        top: '20%',
        right: '-15%',
        width: 250,
        height: 250,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(127,119,221,0.08), transparent)',
        filter: 'blur(50px)',
        pointerEvents: 'none',
      }} />

      {/* Header with Back Button */}
      <div style={{ padding: '16px 20px 12px', background: 'rgba(10,10,20,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={goBack}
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
            <ArrowLeft size={18} color="#aaa" />
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '18px', fontWeight: '600', color: '#fff' }}>{selectedFile?.filename}</div>
            <div style={{ fontSize: '11px', color: '#1D9E75' }}>
              ● {selectedFile?.rows || 0} rows • {selectedFile?.columns || 0} columns
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Questions */}
      <div style={{ padding: '12px 20px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Sparkles size={12} color="#7F77DD" />
          <span style={{ fontSize: '10px', color: '#888' }}>Quick Questions</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {['Total employees', 'Average salary', 'Highest paid', 'List employees'].map((q, idx) => (
            <button
              key={idx}
              onClick={() => setInput(q)}
              style={{
                background: 'rgba(127,119,221,0.15)',
                border: '1px solid rgba(127,119,221,0.2)',
                borderRadius: '30px',
                padding: '6px 14px',
                fontSize: '11px',
                color: '#CECBF6',
                cursor: 'pointer',
              }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{ maxWidth: '80%' }}>
              {msg.role === 'agent' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px', marginLeft: '4px' }}>
                  <Bot size={10} color="#7F77DD" />
                  <span style={{ fontSize: '9px', color: '#7F77DD' }}>DataSense AI</span>
                  <span style={{ fontSize: '8px', color: '#555' }}>{formatTime(msg.timestamp)}</span>
                </div>
              )}
              <div style={{
                background: msg.role === 'user' ? 'linear-gradient(135deg, #7F77DD, #534AB7)' : 'rgba(255,255,255,0.05)',
                borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                padding: '10px 14px',
              }}>
                <div style={{ fontSize: '12px', lineHeight: '1.5', color: msg.role === 'user' ? '#fff' : '#ddd', whiteSpace: 'pre-wrap' }}>
                  {msg.text}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '4px' }}>
            <div className="typing-dots"><span></span><span></span><span></span></div>
            <span style={{ fontSize: '10px', color: '#888' }}>Analyzing...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ background: 'rgba(10,10,20,0.95)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '12px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '28px', padding: '4px 4px 4px 16px' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your data..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#fff',
              fontSize: '13px',
              padding: '10px 0',
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '20px',
              background: input.trim() && !isTyping ? 'linear-gradient(135deg, #7F77DD, #534AB7)' : 'rgba(255,255,255,0.1)',
              border: 'none',
              cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
            }}
          >
            <Send size={16} color={(input.trim() && !isTyping) ? '#fff' : '#555'} />
          </button>
        </div>
      </div>

      <style>{`
        .typing-dots span { width: 6px; height: 6px; border-radius: 3px; background: #7F77DD; display: inline-block; margin: 0 2px; animation: typingDot 1.4s ease infinite; }
        .typing-dots span:nth-child(1) { animation-delay: 0s; }
        .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
        .typing-dots span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes typingDot { 0%, 60%, 100% { transform: translateY(0); opacity: 0.4; } 30% { transform: translateY(-3px); opacity: 1; } }
      `}</style>
    </div>
  );
}

export default Chat;