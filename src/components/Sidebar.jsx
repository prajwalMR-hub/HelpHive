import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Map, User, Settings as SettingsIcon, Bell, Power } from 'lucide-react';
import { Switch } from 'antd';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { label: 'Find Jobs', path: '/find-jobs', icon: <Map size={20} /> },
    { label: 'My Jobs', path: '/my-jobs', icon: <Briefcase size={20} /> },
    { label: 'Profile', path: '/profile', icon: <User size={20} /> },
    { label: 'Settings', path: '/settings', icon: <SettingsIcon size={20} /> },
  ];

  return (
    <motion.div 
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="glass-panel"
      style={{
        width: '260px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        borderRight: 'var(--glass-border)',
        zIndex: 10
      }}
    >
      {/* Brand logo */}
      <div style={{ padding: '0 12px 32px 12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Briefcase size={20} color="#fff" />
        </div>
        <h2 style={{ margin: 0, fontSize: '20px', letterSpacing: '-0.5px' }}>HelpHive<span style={{color: 'var(--accent-primary)'}}>.</span></h2>
      </div>

      {/* Navigation */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
              backgroundColor: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
              textDecoration: 'none',
              fontWeight: isActive ? 500 : 400,
              transition: 'all 0.2s ease',
            })}
            className={({isActive}) => !isActive ? "nav-link-hover" : ""}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>

      {/* Status Toggle & Logout */}
      <div style={{ padding: '24px 12px 0 12px', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '14px', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--accent-success)', boxShadow: '0 0 8px var(--accent-success)'}}></span>
            Online Mode
          </span>
          <Switch defaultChecked />
        </div>
        
        <button style={{
          display: 'flex', alignItems: 'center', gap: '12px', 
          background: 'transparent', border: 'none', 
          color: 'var(--text-secondary)', cursor: 'pointer',
          padding: '8px 4px', fontSize: '14px', width: '100%'
        }}>
          <Power size={20} />
          <span>Sign Out</span>
        </button>
      </div>

      <style>{`
        .nav-link-hover:hover {
          background-color: rgba(255, 255, 255, 0.05) !important;
          color: var(--text-primary) !important;
        }
      `}</style>
    </motion.div>
  );
};

export default Sidebar;
