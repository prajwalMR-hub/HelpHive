import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { userProfile, earningsData, recommendedJobs } from '../data/dummy';
import { TrendingUp, Star, CheckCircle, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';
import JobCard from '../components/JobCard';
import { Progress } from 'antd';

const StatCard = ({ title, value, icon, trend, index }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    className="glass-card" 
    style={{ padding: '24px', flex: 1, minWidth: '200px' }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
      <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
        {icon}
      </div>
      <span style={{ fontSize: '14px', color: 'var(--accent-success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
        <TrendingUp size={16} /> {trend}
      </span>
    </div>
    <div style={{ fontSize: '32px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>{value}</div>
    <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{title}</div>
  </motion.div>
);

const Dashboard = () => {
  return (
    <div className="scrollable-content">
      {/* Top Stats Row */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <StatCard index={1} title="Total Earnings" value={userProfile.earnings} icon={<Wallet size={24} color="var(--accent-primary)" />} trend="+12.5%" />
        <StatCard index={2} title="Jobs Completed" value={userProfile.completedJobs} icon={<CheckCircle size={24} color="var(--accent-success)" />} trend="+8.2%" />
        <StatCard index={3} title="Average Rating" value={userProfile.rating} icon={<Star size={24} color="var(--accent-warning)" />} trend="+0.1" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px', alignItems: 'start' }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Earnings Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '24px' }}>Earnings Overview</h3>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" axisLine={false} tickLine={false} />
                  <YAxis stroke="var(--text-muted)" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-sidebar)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}
                    itemStyle={{ color: 'var(--accent-primary)' }}
                  />
                  <Area type="monotone" dataKey="earnings" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorEarnings)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Recommended Jobs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0 }}>Recommended For You</h3>
              <a href="/find-jobs" style={{ fontSize: '14px', color: 'var(--accent-primary)' }}>View All</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recommendedJobs.slice(0, 2).map((job, idx) => (
                <JobCard key={job.id} job={job} index={idx} />
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right Column / Side Widgets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Profile Completion */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
            className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '16px' }}>Profile Setup</h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '24px 0' }}>
              <Progress type="circle" percent={userProfile.completionRate} strokeColor={'var(--accent-primary)'} trailColor="rgba(255,255,255,0.1)" strokeWidth={8} size={120} />
            </div>
            <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-secondary)' }}>
              Complete your profile to get 3x more job offers.
            </p>
            <button style={{ width: '100%', padding: '10px', background: 'var(--accent-primary)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer', marginTop: '16px', fontWeight: 500 }}>
              Edit Profile
            </button>
          </motion.div>

          {/* Activity Logs (Mockup) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }}
            className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '16px' }}>Recent Activity</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'flex', gap: '12px' }}>
                <span style={{ color: 'var(--accent-success)' }}>•</span> You applied for "Install Ceiling Fans x4"
              </li>
              <li style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'flex', gap: '12px' }}>
                <span style={{ color: 'var(--accent-primary)' }}>•</span> Received $120 for "Fix Kitchen Sink"
              </li>
              <li style={{ fontSize: '14px', color: 'var(--text-secondary)', display: 'flex', gap: '12px' }}>
                <span style={{ color: 'var(--accent-warning)' }}>•</span> Star Review left by John D. (5/5)
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
