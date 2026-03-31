import React from 'react';
import { Switch, Divider, Button } from 'antd';
import { motion } from 'framer-motion';
import { Bell, Lock, Smartphone, ShieldCheck } from 'lucide-react';

const SettingRow = ({ icon, title, description, action }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
     <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
           {icon}
        </div>
        <div>
           <div style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: '15px' }}>{title}</div>
           <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px', maxWidth: '400px' }}>{description}</div>
        </div>
     </div>
     <div>{action}</div>
  </div>
);

const Settings = () => {
  return (
    <div className="scrollable-content" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-card" style={{ padding: '40px' }}>
         <h2 style={{ marginBottom: '8px' }}>Settings & Preferences</h2>
         <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Manage your account configurations and notifications.</p>

         <h3 style={{ fontSize: '16px', color: 'var(--text-primary)', marginTop: '24px' }}>Notifications</h3>
         <Divider style={{ borderColor: 'var(--border-color)', margin: '16px 0' }} />
         
         <SettingRow 
           icon={<Bell size={20} color="var(--accent-primary)" />}
           title="Push Notifications"
           description="Receive instant alerts for new job postings matching your skills in your active radius."
           action={<Switch defaultChecked style={{ background: 'var(--bg-dark)' }} />}
         />
         <SettingRow 
           icon={<Smartphone size={20} color="var(--accent-secondary)" />}
           title="SMS Alerts"
           description="Get text messages for important application updates and direct messages from clients."
           action={<Switch style={{ background: 'var(--bg-dark)' }} />}
         />

         <h3 style={{ fontSize: '16px', color: 'var(--text-primary)', marginTop: '48px' }}>Security & Privacy</h3>
         <Divider style={{ borderColor: 'var(--border-color)', margin: '16px 0' }} />
         
         <SettingRow 
           icon={<Lock size={20} color="var(--accent-warning)" />}
           title="Two-Factor Authentication"
           description="Require an extra security step when logging in from unrecognized devices."
           action={<Button type="default" style={{ background: 'transparent', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>Enable</Button>}
         />
         <SettingRow 
           icon={<ShieldCheck size={20} color="var(--accent-success)" />}
           title="Public Profile Visibility"
           description="Allow clients to discover your profile even if you haven't applied to their job directly."
           action={<Switch defaultChecked style={{ background: 'var(--bg-dark)' }} />}
         />
         
      </motion.div>
    </div>
  );
};

export default Settings;
