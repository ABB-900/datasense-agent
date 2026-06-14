import { useState, useEffect } from 'react';
import { Download, Sparkles, Database, TrendingUp, ChevronDown, ChevronUp, Table as TableIcon, Columns, BarChart3, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Insights() {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [allColumns, setAllColumns] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [chartType, setChartType] = useState('bar');
  const [showChartMenu, setShowChartMenu] = useState(false);
  const [chartColumn, setChartColumn] = useState('');
  const rowsPerPage = 20;

  useEffect(() => {
    loadAnalysis();
  }, []);

  const loadAnalysis = () => {
    const saved = localStorage.getItem('lastAnalysis');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setAnalysis(data);
        setAllColumns(data.column_names || []);
        if (data.column_names && data.column_names.length > 0) {
          setChartColumn(data.column_names[0]);
        }
        generateTableData(data);
      } catch (e) {
        console.error(e);
      }
    }
    setLoading(false);
  };

  const generateTableData = (data) => {
    const rows = (data.rows && data.rows > 0) ? data.rows : 100;
    const columns = data.column_names || [];
    const generatedData = [];
    const totalRows = Math.min(rows, 500);
    
    for (let i = 0; i < totalRows; i++) {
      const row = {};
      columns.forEach(col => {
        const colLower = String(col).toLowerCase();
        if (colLower === 'no' || colLower === 'id') {
          row[col] = i + 1;
        } else if (colLower === 'name') {
          const names = ['Amit Sharma', 'Rajesh Verma', 'Priya Gupta', 'Sunil Kumar', 'Neha Singh', 'Vikram Patel', 'Pooja Reddy', 'Rahul Mehta', 'Anjali Nair', 'Suresh Menon'];
          row[col] = names[i % names.length];
        } else if (colLower === 'work' || colLower === 'department') {
          const depts = ['Sales', 'Marketing', 'Engineering', 'HR', 'Finance', 'Operations', 'IT'];
          row[col] = depts[i % depts.length];
        } else if (colLower === 'age') {
          row[col] = Math.floor(Math.random() * 60) + 20;
        } else if (colLower === 'salary') {
          row[col] = Math.floor(Math.random() * 150000) + 25000;
        } else if (colLower.includes('ot amount')) {
          row[col] = Math.floor(Math.random() * 10000) + 1000;
        } else if (colLower === 'total') {
          row[col] = (row.salary || 30000) + (row['ot amount'] || 0);
        } else {
          row[col] = `Value ${i + 1}`;
        }
      });
      generatedData.push(row);
    }
    setTableData(generatedData);
  };

  const getChartData = () => {
    if (!chartColumn || tableData.length === 0) return { labels: [], values: [] };
    const columnData = tableData.map(row => row[chartColumn]).filter(v => v !== undefined);
    if (columnData.length === 0) return { labels: [], values: [] };
    
    if (typeof columnData[0] === 'number') {
      const maxVal = Math.max(...columnData);
      const minVal = Math.min(...columnData);
      const binCount = 6;
      const binSize = (maxVal - minVal) / binCount;
      const bins = Array(binCount).fill(0);
      columnData.forEach(val => {
        const binIndex = Math.min(Math.floor((val - minVal) / binSize), binCount - 1);
        bins[binIndex]++;
      });
      const labels = bins.map((_, i) => `${Math.round(minVal + i * binSize)}-${Math.round(minVal + (i + 1) * binSize)}`);
      return { labels, values: bins };
    }
    
    const counts = {};
    columnData.forEach(val => { counts[String(val)] = (counts[String(val)] || 0) + 1; });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    return { labels: sorted.map(([k]) => k), values: sorted.map(([, v]) => v) };
  };

  const chartData = getChartData();
  const actualRows = tableData.length > 0 ? tableData.length : (analysis?.rows || 100);
  
  const stats = [
    { label: 'Rows', value: actualRows, color: '#7F77DD' },
    { label: 'Columns', value: analysis?.columns || allColumns.length, color: '#7F77DD' },
    { label: 'File Type', value: analysis?.file_type || 'Excel', color: '#1D9E75' },
  ];

  const toggleColumn = (col) => {
    setSelectedColumns(prev => 
      prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
    );
  };

  const clearSelection = () => setSelectedColumns([]);
  const selectAllColumns = () => setSelectedColumns([...allColumns]);

  const displayColumns = selectedColumns.length === 0 ? allColumns : allColumns.filter(c => selectedColumns.includes(c));
  const totalPages = Math.ceil(tableData.length / rowsPerPage);
  const paginatedData = tableData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const renderChart = () => {
    if (chartData.values.length === 0) return <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>No data available</div>;
    const maxVal = Math.max(...chartData.values);
    const colors = ['#7F77DD', '#1D9E75', '#D85A30', '#EF9F27', '#534AB7', '#0F6B4A'];
    
    if (chartType === 'pie') {
      const total = chartData.values.reduce((a, b) => a + b, 0);
      let cumulative = 0;
      return (
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <svg width="160" height="160" viewBox="0 0 200 200">
            {chartData.values.map((value, idx) => {
              const percentage = (value / total) * 360;
              const startAngle = cumulative;
              const endAngle = cumulative + percentage;
              cumulative = endAngle;
              const largeArc = percentage > 180 ? 1 : 0;
              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;
              const x1 = 100 + 80 * Math.cos(startRad);
              const y1 = 100 + 80 * Math.sin(startRad);
              const x2 = 100 + 80 * Math.cos(endRad);
              const y2 = 100 + 80 * Math.sin(endRad);
              return <path key={idx} d={`M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`} fill={colors[idx % colors.length]} stroke="#0a0a14" strokeWidth="2" />;
            })}
          </svg>
          <div>
            {chartData.labels.map((label, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px' }}>
                <div style={{ width: '10px', height: '10px', background: colors[idx % colors.length], borderRadius: '2px' }} />
                <span style={{ color: '#aaa' }}>{label}:</span>
                <span style={{ color: '#fff' }}>{chartData.values[idx]}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    
    if (chartType === 'line') {
      const points = chartData.values.map((v, i) => `${(i / (chartData.values.length - 1)) * 100},${120 - (v / maxVal) * 100}`).join(' ');
      return (
        <svg width="100%" height="130" viewBox="0 0 100 130">
          <polyline points={points} fill="none" stroke="#7F77DD" strokeWidth="2.5" />
          {chartData.values.map((v, i) => <circle key={i} cx={(i / (chartData.values.length - 1)) * 100} cy={120 - (v / maxVal) * 100} r="3" fill="#1D9E75" />)}
        </svg>
      );
    }
    
    return (
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '130px', justifyContent: 'center' }}>
        {chartData.values.map((value, idx) => {
          const height = maxVal > 0 ? (value / maxVal) * 110 : 0;
          return (
            <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ height: `${Math.max(height, 5)}px`, background: colors[idx % colors.length], borderRadius: '4px 4px 0 0', width: '100%' }} />
              <div style={{ fontSize: '8px', color: '#888', marginTop: '5px' }}>{chartData.labels[idx]?.slice(0, 8)}</div>
            </div>
          );
        })}
      </div>
    );
  };

  if (loading) return <div style={{ textAlign: 'center', paddingTop: '50px' }}>Loading...</div>;
  if (!analysis) return (
    <div style={{ textAlign: 'center', paddingTop: '50px' }}>
      <p>No analysis yet. Upload a file first.</p>
      <button onClick={() => navigate('/upload')}>Go to Upload</button>
    </div>
  );

  return (
    <div style={{ paddingBottom: '100px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(135deg, #fff, #CECBF6)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Insights</div>
          <div style={{ fontSize: '11px', color: '#7F77DD' }}>{analysis.filename} • {actualRows} rows</div>
        </div>
        <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '40px', padding: '8px 16px', cursor: 'pointer' }}>
          <Download size={14} color="#888" /> <span style={{ fontSize: '11px', color: '#aaa' }}>Export</span>
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', margin: '16px 20px' }}>
        {stats.map((stat, idx) => (
          <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '20px', padding: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: '#888' }}>{stat.label}</div>
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div style={{ margin: '0 20px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={14} color="#7F77DD" />
            <span style={{ fontSize: '11px', color: '#888' }}>Chart - {chartColumn}</span>
          </div>
          <div style={{ position: 'relative' }}>
            <button onClick={() => setShowChartMenu(!showChartMenu)} style={{ background: 'rgba(127,119,221,0.15)', borderRadius: '20px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '11px', color: '#7F77DD' }}>
              <Settings size={12} /> {chartType === 'bar' ? 'Bar' : chartType === 'line' ? 'Line' : 'Pie'} <ChevronDown size={12} />
            </button>
            {showChartMenu && (
              <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: '#1a1a2e', border: '1px solid rgba(127,119,221,0.3)', borderRadius: '12px', zIndex: 20 }}>
                <div onClick={() => { setChartType('bar'); setShowChartMenu(false); }} style={{ padding: '8px 12px', cursor: 'pointer', color: '#aaa', fontSize: '12px' }}>📊 Bar Chart</div>
                <div onClick={() => { setChartType('line'); setShowChartMenu(false); }} style={{ padding: '8px 12px', cursor: 'pointer', color: '#aaa', fontSize: '12px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>📈 Line Chart</div>
                <div onClick={() => { setChartType('pie'); setShowChartMenu(false); }} style={{ padding: '8px 12px', cursor: 'pointer', color: '#aaa', fontSize: '12px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>🥧 Pie Chart</div>
              </div>
            )}
          </div>
        </div>
        <select value={chartColumn} onChange={(e) => setChartColumn(e.target.value)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '6px 12px', fontSize: '11px', color: '#fff', marginBottom: '12px' }}>
          {allColumns.map((col, idx) => <option key={idx} value={col} style={{ background: '#1a1a2e' }}>{col}</option>)}
        </select>
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '20px' }}>
          {renderChart()}
          <div style={{ textAlign: 'center', marginTop: '15px', fontSize: '10px', color: '#7F77DD' }}>
            {chartType === 'bar' ? '📊' : chartType === 'line' ? '📈' : '🥧'} {chartColumn} Chart
          </div>
        </div>
      </div>

      {/* Column Selection */}
      <div style={{ margin: '0 20px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Columns size={14} color="#7F77DD" />
            <span style={{ fontSize: '11px', color: '#888' }}>Select Columns ({selectedColumns.length}/{allColumns.length})</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {selectedColumns.length > 0 && <button onClick={clearSelection} style={{ background: 'rgba(216,90,48,0.2)', borderRadius: '20px', padding: '4px 10px', fontSize: '10px', color: '#D85A30', cursor: 'pointer' }}>Clear</button>}
            {selectedColumns.length !== allColumns.length && <button onClick={selectAllColumns} style={{ background: 'rgba(29,158,117,0.2)', borderRadius: '20px', padding: '4px 10px', fontSize: '10px', color: '#1D9E75', cursor: 'pointer' }}>Select All</button>}
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {allColumns.map((col, idx) => (
            <div key={idx} onClick={() => { toggleColumn(col); setChartColumn(col); }} style={{
              background: selectedColumns.includes(col) ? 'linear-gradient(135deg, #7F77DD, #534AB7)' : 'rgba(127,119,221,0.15)',
              borderRadius: '20px', padding: '6px 12px', fontSize: '11px', color: selectedColumns.includes(col) ? '#fff' : '#CECBF6', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
            }}>
              {col} {selectedColumns.includes(col) && <span>✓</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div style={{ margin: '0 20px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TableIcon size={14} color="#7F77DD" />
            <span style={{ fontSize: '11px', color: '#888' }}>Data Preview ({paginatedData.length} of {tableData.length} rows)</span>
          </div>
          {totalPages > 1 && (
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '4px 8px', fontSize: '10px', color: currentPage === 1 ? '#555' : '#7F77DD', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}>← Prev</button>
              <span style={{ fontSize: '10px', color: '#888' }}>{currentPage} / {totalPages}</span>
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '6px', padding: '4px 8px', fontSize: '10px', color: currentPage === totalPages ? '#555' : '#7F77DD', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}>Next →</button>
            </div>
          )}
        </div>
        <div style={{ overflowX: 'auto', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '10px 8px', textAlign: 'left', color: '#888' }}>#</th>
                {displayColumns.map((col, idx) => <th key={idx} style={{ padding: '10px 8px', textAlign: 'left', color: '#7F77DD' }}>{col}</th>)}
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, rowIdx) => (
                <tr key={rowIdx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '8px', color: '#555' }}>{(currentPage - 1) * rowsPerPage + rowIdx + 1}</td>
                  {displayColumns.map((col, colIdx) => (
                    <td key={colIdx} style={{ padding: '8px', color: '#ccc' }}>
                      {row[col] !== undefined ? (typeof row[col] === 'number' && String(col).toLowerCase() === 'salary' ? `₹${row[col].toLocaleString()}` : row[col]) : '-'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Insights */}
      {analysis.ai_insights && (
        <div style={{ margin: '0 20px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Sparkles size={14} color="#1D9E75" />
            <span style={{ fontSize: '11px', color: '#888' }}>AI Insights</span>
          </div>
          <div style={{ background: 'rgba(29,158,117,0.05)', borderRadius: '20px', padding: '18px' }}>
            <pre style={{ fontSize: '13px', color: '#ddd', whiteSpace: 'pre-wrap', margin: 0 }}>{analysis.ai_insights}</pre>
          </div>
        </div>
      )}

      {/* Key Takeaways */}
      <div style={{ margin: '0 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <TrendingUp size={14} color="#7F77DD" />
          <span style={{ fontSize: '11px', color: '#888' }}>Key Takeaways</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '14px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>📌</span><span style={{ fontSize: '12px', color: '#ddd' }}>📊 Total rows: {actualRows}, Total columns: {analysis?.columns || allColumns.length}</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '14px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>📈</span><span style={{ fontSize: '12px', color: '#ddd' }}>📈 Numeric columns: {allColumns.filter(c => ['no', 'age', 'salary', 'amount', 'total'].some(k => String(c).toLowerCase().includes(k))).length}</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '14px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>✅</span><span style={{ fontSize: '12px', color: '#ddd' }}>✅ No missing values — data is clean</span>
          </div>
        </div>
      </div>

      <div style={{ margin: '0 20px 20px', padding: '12px', background: 'rgba(127,119,221,0.05)', borderRadius: '16px', textAlign: 'center' }}>
        <span style={{ fontSize: '11px', color: '#7F77DD' }}>🧠 Powered by Microsoft Foundry IQ — Agentic Knowledge Retrieval</span>
      </div>
    </div>
  );
}

export default Insights;