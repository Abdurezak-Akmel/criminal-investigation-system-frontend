import React, { useState, useEffect } from 'react';
import { Card, Button, Table, Badge, Input, Select, Modal, Alert } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { userService } from '../../services/userService';

export const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    badgeNumber: '',
    role: 'submitter',
    agencyDepartment: '',
    contactPhone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    role: '',
    search: '',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, filters]);

  const fetchUsers = async () => {
    try {
      const data = await userService.getAll();
      setUsers(data.users || []);
    } catch (err) {
      console.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = [...users];

    if (filters.role) {
      filtered = filtered.filter((u) => u.role === filters.role);
    }
    if (filters.search) {
      filtered = filtered.filter(
        (u) =>
          u.fullName?.toLowerCase().includes(filters.search.toLowerCase()) ||
          u.email?.toLowerCase().includes(filters.search.toLowerCase()) ||
          u.badgeNumber?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const data = await userService.create(formData);

      if (data.success) {
        setShowModal(false);
        fetchUsers();
        setFormData({
          email: '',
          password: '',
          fullName: '',
          badgeNumber: '',
          role: 'submitter',
          agencyDepartment: '',
          contactPhone: '',
        });
      } else {
        setError(data.message || 'Failed to create user');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Connection error. Please try again.');
    }
  };

  const getRoleBadge = (role: string): 'success' | 'error' | 'warning' | 'info' | 'default' => {
    const variants: Record<string, 'success' | 'error' | 'warning' | 'info' | 'default'> = {
      admin: 'error',
      referee: 'warning',
      submitter: 'info',
    };
    return variants[role] || 'default';
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Users Management</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          + Add User
        </Button>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            placeholder="Search users..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <Select
            options={[
              { value: '', label: 'All Roles' },
              { value: 'admin', label: 'Admin' },
              { value: 'referee', label: 'Referee' },
              { value: 'submitter', label: 'Submitter' },
            ]}
            value={filters.role}
            onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          />
        </div>
      </Card>

      {/* Users Table */}
      <Card>
        <Table
          columns={[
            { key: 'fullName', header: 'Name' },
            { key: 'email', header: 'Email' },
            { key: 'badgeNumber', header: 'Badge #' },
            { key: 'role', header: 'Role' },
            { key: 'agencyDepartment', header: 'Department' },
            { key: 'isActive', header: 'Status' },
          ]}
          data={filteredUsers.map((u: any) => ({
            ...u,
            role: <Badge variant={getRoleBadge(u.role)}>{u.role}</Badge>,
            isActive: (
              <Badge variant={u.isActive ? 'success' : 'error'}>{u.isActive ? 'Active' : 'Inactive'}</Badge>
            ),
          }))}
        />
      </Card>

      {/* Add User Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add New User">
        {error && <Alert variant="error">{error}</Alert>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
          <Input
            label="Badge Number"
            value={formData.badgeNumber}
            onChange={(e) => setFormData({ ...formData, badgeNumber: e.target.value })}
            required
          />
          <Select
            label="Role"
            options={[
              { value: 'submitter', label: 'Submitter' },
              { value: 'referee', label: 'Referee' },
              { value: 'admin', label: 'Admin' },
            ]}
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
          <Input
            label="Agency Department"
            value={formData.agencyDepartment}
            onChange={(e) => setFormData({ ...formData, agencyDepartment: e.target.value })}
          />
          <Input
            label="Contact Phone"
            type="tel"
            value={formData.contactPhone}
            onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
          />
          <div className="flex gap-4">
            <Button type="submit" variant="primary">
              Add User
            </Button>
            <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
};