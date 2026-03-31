import React from 'react';
import { userProfile } from '../data/dummy';
import { Form, Input, Select, Button, Upload, Progress, Tag } from 'antd';
import { UploadOutlined, StarFilled } from '@ant-design/icons';
import { motion } from 'framer-motion';

const { TextArea } = Input;

const Profile = () => {
  const [form] = Form.useForm();

  return (
    <div className="scrollable-content" style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
      {/* Left Column - Profile Settings Form */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card" style={{ flex: 2, minWidth: '400px', padding: '32px' }}>
        <h2 style={{ marginBottom: '24px' }}>Edit Profile</h2>
        
        <Form form={form} layout="vertical" initialValues={{
          name: userProfile.name,
          title: userProfile.title,
          location: userProfile.location,
          about: "Experienced professional with over 5 years of field experience in home repair, specializing in residential plumbing solutions and electrical troubleshooting. Fully licensed and bonded."
        }}>
          
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', marginBottom: '32px' }}>
            <img src={userProfile.avatar} alt="Profile" style={{ width: 100, height: 100, borderRadius: '50%', border: '2px solid var(--border-color)' }} />
            <div>
              <Upload>
                <Button icon={<UploadOutlined />} style={{ backgroundColor: 'transparent', color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}>
                  Change Avatar
                </Button>
              </Upload>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>JPG, GIF or PNG. Max size of 2MB</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px' }}>
            <Form.Item label={<span style={{color: 'var(--text-secondary)'}}>Full Name</span>} name="name" style={{ flex: 1 }}>
              <Input size="large" style={{ background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-color)' }} />
            </Form.Item>
            <Form.Item label={<span style={{color: 'var(--text-secondary)'}}>Professional Title</span>} name="title" style={{ flex: 1 }}>
              <Input size="large" style={{ background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-color)' }} />
            </Form.Item>
          </div>

          <Form.Item label={<span style={{color: 'var(--text-secondary)'}}>Location / Operations Base</span>} name="location">
             <Input size="large" style={{ background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-color)' }} />
          </Form.Item>

          <Form.Item label={<span style={{color: 'var(--text-secondary)'}}>About Me</span>} name="about">
             <TextArea rows={4} style={{ background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid var(--border-color)' }} />
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '32px' }}>
             <Button size="large" ghost style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}>Cancel</Button>
             <Button size="large" type="primary">Save Changes</Button>
          </div>
        </Form>
      </motion.div>

      {/* Right Column - Stats & Skills Summary */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div className="glass-card" style={{ padding: '32px', textAlign: 'center' }}>
           <h3>Profile Strength</h3>
           <Progress 
            type="dashboard" 
            percent={userProfile.completionRate} 
            strokeColor="var(--accent-primary)" 
            trailColor="var(--bg-dark)"
            style={{ margin: '24px 0' }}
           />
           <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Add Certifications to reach 100% and unlock Premium Jobs!</p>
        </div>

        <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '16px' }}>My Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {userProfile.skills.map((skill) => (
                <Tag key={skill} color="rgba(59, 130, 246, 0.15)" style={{ color: 'var(--accent-primary)', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '6px 12px', borderRadius: 'var(--radius-xl)' }}>
                  {skill}
                </Tag>
              ))}
              <Tag color="var(--bg-darker)" style={{ border: '1px dashed var(--border-color)', color: 'var(--text-secondary)', padding: '6px 12px', borderRadius: 'var(--radius-xl)', cursor: 'pointer' }}>
                + Add Skill
              </Tag>
            </div>
        </div>

        <div className="glass-card" style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
               <h3 style={{ margin: 0 }}>Reputation</h3>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                 <StarFilled style={{ color: 'var(--accent-warning)', fontSize: '18px' }} />
                 <span style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>{userProfile.rating}</span>
                 <span>({userProfile.reviews} reviews)</span>
               </div>
            </div>
            <Button type="link">View All</Button>
        </div>

      </motion.div>
    </div>
  );
};

export default Profile;
