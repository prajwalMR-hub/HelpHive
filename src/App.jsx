import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './pages/Dashboard';
import FindJobs from './pages/FindJobs';
import MyJobs from './pages/MyJobs';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import './App.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{padding: '50px', color: '#ff4d4f', background: '#0f1115', minHeight: '100vh', zIndex: 9999, position: 'relative'}}>
          <h1>Application Crashed</h1>
          <p>The React application threw an error:</p>
          <pre style={{ background: '#1a1d24', padding: '20px', borderRadius: '8px' }}>{this.state.error.toString()}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="app-container">
          <Sidebar />
          <div className="main-content-wrapper">
            <TopNav />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/find-jobs" element={<FindJobs />} />
              <Route path="/my-jobs" element={<MyJobs />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
