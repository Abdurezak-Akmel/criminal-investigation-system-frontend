import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Table, Badge } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { caseService } from '../../services/caseService';
import { userService } from '../../services/userService';
import { Users, FolderOpen, FileText, Clock } from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [casesData, usersData] = await Promise.all([
        caseService.getAll(),
        userService.getAll(),
      ]);
      setCases(casesData.cases || []);
      setUsers(usersData.users || []);
    } catch (err) {
      console.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalUsers: users.length,
    totalCases: cases.length,
    totalEvidence: cases.reduce((acc: number, c: any) => acc + (c.evidenceCount || 0), 0),
    pendingReview: cases.filter((c: any) => c.status === 'under_review').length,
  };

  const getStatusBadge = (status: string): 'success' | 'error' | 'warning' | 'info' | 'default' => {
    const variants: Record<string, 'success' | 'error' | 'warning' | 'info' | 'default'> = {
      open: 'info',
      under_review: 'warning',
      deferred: 'warning',
      closed_resolved: 'success',
      closed_unresolved: 'error',
    };
    return variants[status] || 'default';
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
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Users', value: stats.totalUsers, icon: <Users size={24} />, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
            { label: 'Total Cases', value: stats.totalCases, icon: <FolderOpen size={24} />, color: 'text-green-600 bg-green-100 dark:bg-green-900/30' },
            { label: 'Evidence Items', value: stats.totalEvidence, icon: <FileText size={24} />, color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30' },
            { label: 'Pending Review', value: stats.pendingReview, icon: <Clock size={24} />, color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30' },
          ].map((stat, idx) => (
            <Card key={idx}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>{stat.icon}</div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Cases */}
          <Card title="Recent Cases">
            <Table
              columns={[
                { key: 'caseNumber', header: 'Case #' },
                { key: 'title', header: 'Title' },
                { key: 'status', header: 'Status' },
              ]}
              data={cases.slice(0, 5).map((c: any) => ({
                ...c,
                status: <Badge variant={getStatusBadge(c.status)}>{c.status.replace('_', ' ')}</Badge>,
              }))}
            />
            <div className="mt-4">
              <Button variant="primary" onClick={() => navigate('/admin/cases')}>
                View All Cases
              </Button>
            </div>
          </Card>

          {/* Recent Users */}
          <Card title="Recent Users">
            <Table
              columns={[
                { key: 'fullName', header: 'Name' },
                { key: 'email', header: 'Email' },
                { key: 'role', header: 'Role' },
              ]}
              data={users.slice(0, 5).map((u: any) => ({
                ...u,
                role: <Badge variant={getRoleBadge(u.role)}>{u.role}</Badge>,
              }))}
            />
            <div className="mt-4">
              <Button variant="primary" onClick={() => navigate('/admin/users')}>
                View All Users
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};