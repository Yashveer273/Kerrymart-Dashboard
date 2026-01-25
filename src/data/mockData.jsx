// src/data/mockData.js

// eslint-disable-next-line react-refresh/only-export-components
export const REVENUE_DATA = [
  { label: 'Jan', value: 12000 },
  { label: 'Feb', value: 19000 },
  { label: 'Mar', value: 15000 },
  { label: 'Apr', value: 25000 },
  { label: 'May', value: 22000 },
  { label: 'Jun', value: 30000 },
  { label: 'Jul', value: 28000 },
  { label: 'Aug', value: 35000 },
  { label: 'Sep', value: 42000 },
  { label: 'Oct', value: 39000 },
  { label: 'Nov', value: 48000 },
  { label: 'Dec', value: 52000 },
];

// eslint-disable-next-line react-refresh/only-export-components
export const ANALYTICS_DATA = [
  { label: 'Mon', value: 2400 },
  { label: 'Tue', value: 1398 },
  { label: 'Wed', value: 9800 },
  { label: 'Thu', value: 3908 },
  { label: 'Fri', value: 4800 },
  { label: 'Sat', value: 3800 },
  { label: 'Sun', value: 4300 },
];

// eslint-disable-next-line react-refresh/only-export-components
export const RECENT_TRANSACTIONS = [
  { id: 1, name: 'iPhone 15 Pro', date: '2 mins ago', amount: 999.00, type: 'credit', icon: 'smartphone' },
  { id: 2, name: 'Starbucks', date: '2 hours ago', amount: -12.50, type: 'debit', icon: 'coffee' },
  { id: 3, name: 'Subscription', date: '5 hours ago', amount: -29.00, type: 'debit', icon: 'repeat' },
  { id: 4, name: 'Refund', date: '1 day ago', amount: 45.00, type: 'credit', icon: 'refresh' },
];

export const USERS_DATA = Array.from({ length: 45 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 3 === 0 ? 'Admin' : 'User',
  status: i % 4 === 0 ? 'Inactive' : 'Active',
  joinDate: '2023-10-24'
}));

// eslint-disable-next-line react-refresh/only-export-components
export const ORDERS_DATA = [
  { id: 'ORD-001', customer: 'John Doe', product: 'Pro Plan Subscription', date: 'Oct 24, 2023', amount: 99.00, status: 'Completed' },
  { id: 'ORD-002', customer: 'Alice Smith', product: 'Design Tools Bundle', date: 'Oct 23, 2023', amount: 450.00, status: 'Pending' },
  { id: 'ORD-003', customer: 'Mike Johnson', product: 'API Access Key', date: 'Oct 22, 2023', amount: 29.00, status: 'Failed' },
  { id: 'ORD-004', customer: 'Sarah Wilson', product: 'Enterprise License', date: 'Oct 21, 2023', amount: 2499.00, status: 'Completed' },
  { id: 'ORD-005', customer: 'Tom Brown', product: 'Consulting Hour', date: 'Oct 20, 2023', amount: 150.00, status: 'Completed' },
  { id: 'ORD-006', customer: 'Emma Davis', product: 'Cloud Storage', date: 'Oct 19, 2023', amount: 15.00, status: 'Active' },
  { id: 'ORD-007', customer: 'James Miller', product: 'UI Kit', date: 'Oct 18, 2023', amount: 49.00, status: 'Completed' },
];