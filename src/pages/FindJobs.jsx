import React, { useState } from 'react';
import { Input, Select, Slider, Button } from 'antd';
import { Search, Map as MapIcon, Filter } from 'lucide-react';
import JobCard from '../components/JobCard';
import { recommendedJobs } from '../data/dummy';
import { motion } from 'framer-motion';

const { Option } = Select;

const FindJobs = () => {
  const [distance, setDistance] = useState(15);

  return (
    <div className="scrollable-content" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header and Filters */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: '24px' }}>
        <h2 style={{ margin: '0 0 24px 0' }}>Find Nearby Jobs</h2>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>Start Typing to Search</label>
            <Input 
              size="large" 
              placeholder="e.g. Plumbing, Electrician..." 
              prefix={<Search size={18} color="var(--text-muted)" />} 
              style={{ backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', color: 'white' }} 
            />
          </div>
          <div style={{ width: '200px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>Category</label>
            <Select size="large" defaultValue="all" style={{ width: '100%' }} popupClassName="dark-select">
              <Option value="all">All Categories</Option>
              <Option value="plumbing">Plumbing</Option>
              <Option value="electrical">Electrical</Option>
              <Option value="handyman">General Handyman</Option>
            </Select>
          </div>
          <div style={{ width: '250px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '13px' }}>Max Distance: {distance} miles</label>
            <Slider 
              min={1} max={50} defaultValue={15} 
              onChange={setDistance}
              tooltip={{ formatter: null }}
              trackStyle={{ backgroundColor: 'var(--accent-primary)' }}
              handleStyle={{ borderColor: 'var(--accent-primary)', backgroundColor: '#fff' }}
            />
          </div>
          <Button size="large" type="primary" icon={<Filter size={18} />}>Filter Results</Button>
        </div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '24px', flex: 1, minHeight: 0 }}>
        {/* Results Stream */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', paddingRight: '8px' }}>
          {recommendedJobs.map((job, idx) => (
            <JobCard key={job.id} job={job} index={idx} />
          ))}
          {recommendedJobs.map((job, idx) => (
            <JobCard key={`clone-${job.id}`} job={job} index={idx+3} />
          ))}
        </div>

        {/* Map Placeholder View */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
          className="glass-card" 
          style={{ position: 'relative', overflow: 'hidden', minHeight: '500px' }}
        >
          {/* Map Image Mockup */}
          <div style={{ 
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
            background: 'url("https://www.google.com/maps/d/thumbnail?mid=1h4145N1AONl-uL8lT2sXpQ9I60w") center/cover no-repeat',
            opacity: 0.5,
            filter: 'grayscale(100%) invert(90%) contrast(1.2)'
          }}></div>
          
          <div style={{ position: 'absolute', top: 20, left: 20, right: 20, zIndex: 2 }}>
            <div className="glass-panel" style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(15, 17, 21, 0.8)' }}>
              <MapIcon size={18} color="var(--accent-primary)" />
              <span style={{ fontWeight: 500 }}>Interactive Job Map</span>
            </div>
          </div>

          {/* Dummy Pins */}
          <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 2 }}>
            <div style={{ width: 24, height: 24, background: 'var(--accent-danger)', borderRadius: '50%', border: '3px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }}></div>
          </div>
          <div style={{ position: 'absolute', top: '60%', left: '30%', transform: 'translate(-50%, -50%)', zIndex: 2 }}>
            <div style={{ width: 20, height: 20, background: 'var(--accent-primary)', borderRadius: '50%', border: '2px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }}></div>
          </div>
          
          <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20, zIndex: 2 }}>
             <Button type="primary" block size="large" style={{ backgroundColor: 'var(--bg-darker)', borderColor: 'var(--border-light)' }}>
                View in Fullscreen
             </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FindJobs;
