import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../api/client';
import SmartSidebar from '../../components/SmartSidebar';
import { Search, Plus, Trash2, ArrowLeft, ShieldCheck, Building2, Mail, Phone, X } from 'lucide-react';
import './Directory.css';

interface BranchAdmin {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number?: string;
  role: string;
  is_active: boolean;
  school_id?: string;
  school_name?: string;
  branch_name?: string;
}

const BranchAdmins: React.FC = () => {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState<BranchAdmin[]>([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    password: '',
    school_id: '',
  });

  const fetchBranchAdmins = async () => {
    setLoading(true);
    try {
      const [staffRes, branchRes] = await Promise.all([
        apiClient.get('/admin/staff', { params: { role: 'branch_admin' } }),
        apiClient.get('/franchise/branches').catch(() => ({ data: { data: [] } })),
      ]);
      const raw = Array.isArray(staffRes.data) ? staffRes.data : (staffRes.data?.data || []);
      const onlyBranchAdmins = raw.filter((u: any) => u.role === 'school_admin');
      setAdmins(onlyBranchAdmins);
      if (branchRes.data?.data) setBranches(branchRes.data.data);
    } catch (error) {
      console.error('Failed to fetch branch admins', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranchAdmins();
  }, []);

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('/admin/staff', {
        ...formData,
        role: 'school_admin',
        designation: 'Branch Admin',
        department: 'Administration',
      });
      setIsAddModalOpen(false);
      setFormData({ first_name: '', last_name: '', email: '', phone_number: '', password: '', school_id: '' });
      fetchBranchAdmins();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to create Branch Admin');
    }
  };

  const handleDeleteAdmin = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove Branch Admin "${name}"?`)) return;
    try {
      await apiClient.delete(`/admin/staff/${id}`);
      fetchBranchAdmins();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete Branch Admin');
    }
  };

  const filtered = admins.filter((a) =>
    `${a.first_name} ${a.last_name} ${a.email} ${a.branch_name || a.school_name || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <SmartSidebar />
      <main className="main-content" style={{ position: 'relative', zIndex: 10 }}>
        <header className="header" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button
              onClick={() => navigate(-1)}
              style={{
                background: 'white',
                color: 'var(--text-main)',
                border: '1px solid #e5e7eb',
                padding: '0.5rem',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '1rem',
              }}
              title="Go Back"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="welcome-text" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={24} color="#2563EB" /> Branch Admins
              </h1>
              <p className="date-text">Manage franchise branch administrators separately from teaching &amp; school staff</p>
            </div>
          </div>

          <button className="btn-primary" onClick={() => setIsAddModalOpen(true)}>
            <Plus size={18} /> Add Branch Admin
          </button>
        </header>

        <div className="glass-card table-container" style={{ padding: '1.5rem' }}>
          <div className="table-header flex-between" style={{ marginBottom: '1.25rem', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="search-box" style={{ width: '360px' }}>
              <Search size={18} className="text-muted" />
              <input
                type="text"
                placeholder="Search branch admin by name, email, or branch..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>
              Total Branch Admins: <strong style={{ color: '#2563EB' }}>{filtered.length}</strong>
            </span>
          </div>

          {loading ? (
            <div className="flex-center py-8">Loading branch admins...</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Branch Admin</th>
                  <th>Assigned Branch</th>
                  <th>Contact</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((admin) => (
                    <tr key={admin.id}>
                      <td>
                        <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.95rem' }}>
                          {admin.first_name} {admin.last_name}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '2px' }}>
                          <Mail size={12} /> {admin.email}
                        </div>
                      </td>
                      <td>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            background: '#EFF6FF',
                            color: '#1D4ED8',
                            border: '1px solid #DBEAFE',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '999px',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                          }}
                        >
                          <Building2 size={13} />
                          {admin.branch_name || admin.school_name || 'Unassigned'}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: '0.85rem', color: '#334155', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Phone size={13} color="#64748B" />
                          {admin.phone_number || '—'}
                        </span>
                      </td>
                      <td>
                        <span
                          style={{
                            background: admin.is_active !== false ? '#DCFCE7' : '#FEE2E2',
                            color: admin.is_active !== false ? '#15803D' : '#B91C1C',
                            padding: '0.25rem 0.65rem',
                            borderRadius: '999px',
                            fontSize: '0.75rem',
                            fontWeight: 800,
                          }}
                        >
                          {admin.is_active !== false ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <button
                          className="icon-btn text-red"
                          title="Remove Branch Admin"
                          onClick={() => handleDeleteAdmin(admin.id, `${admin.first_name} ${admin.last_name}`)}
                          style={{
                            color: '#DC2626',
                            background: '#FEF2F2',
                            borderRadius: '0.5rem',
                            padding: '0.45rem',
                            border: '1px solid #FECACA',
                            cursor: 'pointer',
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-muted">
                      No branch admins found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        {isAddModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content" style={{ maxWidth: '460px' }}>
              <div className="modal-header">
                <h2>Add Branch Admin</h2>
                <button className="icon-btn" onClick={() => setIsAddModalOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleAddAdmin} className="modal-form">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.first_name}
                    onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.last_name}
                    onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    className="input-field"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.phone_number}
                    onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Assign Branch</label>
                  <select
                    className="input-field"
                    value={formData.school_id}
                    onChange={(e) => setFormData({ ...formData, school_id: e.target.value })}
                    required
                  >
                    <option value="">-- Select Branch --</option>
                    {branches.map((b: any) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    className="input-field"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setIsAddModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Create Branch Admin
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default BranchAdmins;
