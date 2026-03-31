import React, { useState } from 'react';
import { MapPin, DollarSign, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import { Button, Tag } from 'antd';
import { motion } from 'framer-motion';

const JobCard = ({ job, index = 0 }) => {
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(job.status === 'Saved');

  const handleApply = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setApplied(true);
    }, 1500);
  };

  const getUrgencyColor = (urgency) => {
    switch(urgency) {
      case 'High': return 'var(--accent-danger)';
      case 'Medium': return 'var(--accent-warning)';
      default: return 'var(--accent-success)';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card" 
      style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{job.title}</h3>
          <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: '13px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={14} /> {job.location} ({job.distance} mi)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={14} /> {job.postedAt}
            </span>
          </div>
        </div>
        <button 
          onClick={() => setSaved(!saved)}
          style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: saved ? 'var(--accent-primary)' : 'var(--text-muted)' }}
        >
          {saved ? <BookmarkCheck size={24} /> : <Bookmark size={24} />}
        </button>
      </div>

      <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', flex: 1 }}>
        {job.description || "Looking for an experienced professional to complete this task efficiently. Please refer to standard procedures for Health and Safety."}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
            <DollarSign size={16} color="var(--accent-success)" />
            {job.salary}
          </span>
          <Tag color={getUrgencyColor(job.urgency)} style={{ border: 'none', borderRadius: '4px', background: 'rgba(255,255,255,0.05)' }}>
            {job.urgency} Urgency
          </Tag>
        </div>
        
        <Button 
          type="primary" 
          loading={loading} 
          disabled={applied}
          onClick={handleApply}
          style={{ 
            backgroundColor: applied ? 'var(--bg-dark)' : 'var(--accent-primary)',
            borderColor: applied ? 'var(--border-color)' : 'var(--accent-primary)',
            color: applied ? 'var(--text-secondary)' : '#fff',
            borderRadius: 'var(--radius-sm)'
          }}
        >
          {applied ? 'Applied' : 'Apply Now'}
        </Button>
      </div>
    </motion.div>
  );
};

export default JobCard;
