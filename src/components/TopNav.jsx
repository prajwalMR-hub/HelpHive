import React from 'react';
import { Bell, Search, MapPin } from 'lucide-react';
import { Dropdown, Badge, Avatar } from 'antd';
import { userProfile, notifications } from '../data/dummy';
import { motion } from 'framer-motion';

const TopNav = () => {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const items = notifications.map(notif => ({
    key: notif.id,
    label: (
      <div style={{ padding: '8px 4px', width: '250px' }}>
        <div style={{ fontWeight: 500, fontSize: '14px', color: notif.isRead ? 'var(--text-secondary)' : 'var(--text-primary)'}}>
          {notif.title}
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{notif.time}</div>
      </div>
    )
  }));

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 32px',
        borderBottom: 'var(--glass-border)',
        zIndex: 5,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>HelpHive Dashboard</h1>
        
        {/* Placeholder specific header action or breadcrumbs could go here */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', background: 'var(--bg-dark)', padding: '6px 16px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)' }}>
          <MapPin size={16} color="var(--accent-primary)"/>
          <span style={{ fontSize: '13px' }}>{userProfile.location}</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        {/* Notifications Dropdown */}
        <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
          <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <Badge count={unreadCount} size="small" color="var(--accent-danger)">
              <div style={{ 
                padding: '8px', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}
              className="hover-bg-light"
              >
                <Bell size={20} color="var(--text-secondary)" />
              </div>
            </Badge>
          </div>
        </Dropdown>

        {/* Profile Snippet */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 500, fontSize: '14px' }}>{userProfile.name}</div>
            <div style={{ fontSize: '12px', color: 'var(--accent-success)' }}>Pro Worker</div>
          </div>
          <Avatar src={userProfile.avatar} size={40} style={{ border: '2px solid var(--border-light)' }}/>
        </div>
      </div>

      <style>{`
        .hover-bg-light:hover {
          background-color: rgba(255,255,255,0.1) !important;
        }
      `}</style>
    </motion.div>
  );
};

export default TopNav;
