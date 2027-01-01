import React, { useEffect, useState } from 'react';
import SmartSidebar from '../components/SmartSidebar';
import apiClient from '../api/client';
import { Bell, CheckCheck, Megaphone, MessageSquare, Calendar, Wallet, BookOpen } from 'lucide-react';
import './admin/Dashboard.css';

interface NotificationItem {
  id: string;
  title: string;
  body?: string;
  type?: string;
  is_read: boolean;
  created_at?: string;
}

const NotificationsPage: React.FC = () => {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await apiClient.get('/notifications');
      setItems(res.data?.data || []);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAllRead = async () => {
    try {
      await apiClient.put('/notifications/read-all');
      setItems(prev => prev.map(n => ({ ...n, is_read: true })));
    } catch (err) {
      console.error('Mark all read failed:', err);
    }
  };

  const markOneRead = async (id: string) => {
    try {
      await apiClient.put(`/notifications/${id}/read`);
      setItems(prev => prev.map(n => (n.id === id ? { ...n, is_read: true } : n)));
    } catch {
      // ignore
    }
  };

  const getIcon = (type?: string) => {
    switch (type) {
      case 'chat': return <MessageSquare size={18} color="#0284C7" />;
      case 'notice': return <Megaphone size={18} color="#DB2777" />;
      case 'fee_reminder': return <Wallet size={18} color="#D97706" />;
      case 'homework': return <BookOpen size={18} color="#059669" />;
      case 'leave': return <Calendar size={18} color="#7C3AED" />;
      default: return <Bell size={18} color="#4F46E5" />;
    }
  };

  return (
    <div className="dashboard-layout">
      <SmartSidebar />
      <main className="dashboard-main" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1E293B', margin: 0 }}>Notifications</h1>
            <p style={{ color: '#64748B', margin: '4px 0 0' }}>Stay updated with chats, notices, fees, and leave alerts</p>
          </div>
          <button
            onClick={markAllRead}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#EEF2FF',
              color: '#4F46E5',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '10px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <CheckCheck size={16} /> Mark All Read
          </button>
        </div>

        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748B' }}>Loading notifications...</div>
        ) : items.length === 0 ? (
          <div style={{ padding: '60px 20px', textAlign: 'center', background: '#fff', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
            <Bell size={42} color="#CBD5E1" style={{ marginBottom: '10px' }} />
            <h3 style={{ margin: '0 0 6px', color: '#475569' }}>No Notifications Yet</h3>
            <p style={{ margin: 0, color: '#94A3B8', fontSize: '0.9rem' }}>Alerts for chats, notices, fees, and leaves will appear here.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {items.map(item => (
              <div
                key={item.id}
                onClick={() => !item.is_read && markOneRead(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '14px',
                  padding: '16px',
                  borderRadius: '14px',
                  background: item.is_read ? '#FFFFFF' : '#F5F3FF',
                  border: '1px solid #E2E8F0',
                  borderLeft: item.is_read ? '1px solid #E2E8F0' : '4px solid #6366F1',
                  cursor: 'pointer',
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {getIcon(item.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: '#1E293B', fontSize: '0.95rem' }}>{item.title}</div>
                  {item.body && <div style={{ color: '#475569', fontSize: '0.88rem', marginTop: '4px' }}>{item.body}</div>}
                  <div style={{ color: '#94A3B8', fontSize: '0.78rem', marginTop: '6px' }}>
                    {item.created_at ? new Date(item.created_at).toLocaleString() : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default NotificationsPage;
