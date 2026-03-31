import React from 'react';
import { Tabs } from 'antd';
import { savedJobs } from '../data/dummy';
import JobCard from '../components/JobCard';
import { motion } from 'framer-motion';

const MyJobs = () => {
  const pendingApps = savedJobs.filter(job => job.status === 'Pending Application');
  const savedAndFavorites = savedJobs.filter(job => job.status === 'Saved');

  const tabItems = [
    {
      key: 'applied',
      label: 'Applied Jobs (1)',
      children: (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {pendingApps.map((job, idx) => <JobCard key={job.id} job={job} index={idx} />)}
        </motion.div>
      )
    },
    {
      key: 'saved',
      label: 'Saved & Watchlist',
      children: (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {savedAndFavorites.map((job, idx) => <JobCard key={job.id} job={job} index={idx} />)}
        </motion.div>
      )
    },
    {
      key: 'completed',
      label: 'Completed Gigs',
      children: (
        <div className="glass-card" style={{ padding: '48px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <h3>No recently completed jobs</h3>
          <p>Your finished jobs will appear here.</p>
        </div>
      )
    }
  ];

  return (
    <div className="scrollable-content" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-panel" style={{ padding: '24px 32px' }}>
        <h2 style={{ margin: 0, marginBottom: '24px' }}>My Applications</h2>
        
        <Tabs 
          defaultActiveKey="applied" 
          items={tabItems} 
          popupClassName="dark-tabs"
          style={{ '--ant-primary-color': 'var(--accent-primary)', '--ant-background': 'transparent' }}
          className="custom-dark-tabs"
        />
      </div>

      <style>{`
        .custom-dark-tabs .ant-tabs-nav { margin-bottom: 32px !important; }
        .custom-dark-tabs .ant-tabs-tab { color: var(--text-secondary) !important; font-size: 16px; padding: 12px 24px !important; }
        .custom-dark-tabs .ant-tabs-tab-active .ant-tabs-tab-btn { color: var(--accent-primary) !important; font-weight: 500; }
        .custom-dark-tabs .ant-tabs-ink-bar { background: var(--accent-primary) !important; height: 3px !important; }
      `}</style>
    </div>
  );
};

export default MyJobs;
