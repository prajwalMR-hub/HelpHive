export const userProfile = {
  name: "Alex Mercer",
  title: "Professional Plumber & Handyman",
  avatar: "https://i.pravatar.cc/150?u=alex",
  rating: 4.8,
  reviews: 142,
  completedJobs: 308,
  earnings: "$12,450",
  joinDate: "Jan 2024",
  skills: ["Plumbing", "Electrical", "Carpentry", "Appliance Repair"],
  location: "Downtown Metro",
  completionRate: 85, 
};

export const earningsData = [
  { name: 'Jan', earnings: 1200 },
  { name: 'Feb', earnings: 1900 },
  { name: 'Mar', earnings: 1500 },
  { name: 'Apr', earnings: 2200 },
  { name: 'May', earnings: 1800 },
  { name: 'Jun', earnings: 2450 },
];

export const recommendedJobs = [
  {
    id: 1,
    title: "Emergency Pipe Leak Repair",
    location: "4 Miles away",
    salary: "$150 - $200",
    distance: 4.2,
    urgency: "High",
    postedAt: "2 hours ago",
    description: "Main water pipe burst in basement. Need immediate assistance to stop flooding."
  },
  {
    id: 2,
    title: "Install Ceiling Fans x4",
    location: "12 Miles away",
    salary: "$120 - $180",
    distance: 12.5,
    urgency: "Medium",
    postedAt: "5 hours ago",
    description: "Need four ceiling fans installed in a newly renovated apartment."
  },
  {
    id: 3,
    title: "Fix Kitchen Sink Drainage",
    location: "2 Miles away",
    salary: "$80 - $100",
    distance: 1.8,
    urgency: "Low",
    postedAt: "1 day ago",
    description: "Slow draining sink. Probably a clog in the main P-trap."
  }
];

export const savedJobs = [
  {
    id: 4,
    title: "Assemble IKEA Wardrobe",
    location: "6 Miles away",
    salary: "$100",
    distance: 6.0,
    urgency: "Low",
    postedAt: "2 days ago",
    status: "Saved"
  },
  {
    id: 5,
    title: "Replace Circuit Breaker Box",
    location: "8 Miles away",
    salary: "$300 - $400",
    distance: 8.4,
    urgency: "High",
    postedAt: "1 day ago",
    status: "Pending Application"
  }
];

export const notifications = [
  { id: 1, type: 'job_alert', title: 'New Plumbing Job near you!', time: '10 min ago', isRead: false },
  { id: 2, type: 'application', title: 'Application Accepted: Fix Sink', time: '1 hour ago', isRead: false },
  { id: 3, type: 'system', title: 'Profile completed to 85%', time: 'Yesterday', isRead: true },
];
