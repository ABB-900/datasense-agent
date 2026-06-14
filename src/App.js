import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DarkModeProvider } from './context/DarkModeContext';
import Home from './pages/Home';
import Insights from './pages/Insights';
import Upload from './pages/Upload';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PrivacySecurity from './pages/PrivacySecurity';
import Achievements from './pages/Achievements';
import HelpSupport from './pages/HelpSupport';
import BottomNav from './components/BottomNav';
import './App.css';

function App() {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  return (
    <DarkModeProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', transition: 'all 0.3s ease', maxWidth: '430px', margin: '0 auto', position: 'relative' }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/privacy-security" element={<PrivacySecurity />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/help-support" element={<HelpSupport />} />
            <Route path="/" element={isAuthenticated ? <Home /> : <Login />} />
            <Route path="/insights" element={isAuthenticated ? <Insights /> : <Login />} />
            <Route path="/upload" element={isAuthenticated ? <Upload /> : <Login />} />
            <Route path="/chat" element={isAuthenticated ? <Chat /> : <Login />} />
            <Route path="/profile" element={isAuthenticated ? <Profile /> : <Login />} />
            <Route path="/notifications" element={isAuthenticated ? <Notifications /> : <Login />} />
          </Routes>
          {isAuthenticated && <BottomNav />}
        </div>
      </BrowserRouter>
    </DarkModeProvider>
  );
}

export default App;