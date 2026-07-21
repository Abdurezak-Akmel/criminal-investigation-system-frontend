import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Table, Badge } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { caseService } from '../../services/caseService';
import { FolderOpen, FileText, Clock, CheckCircle } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const casesData = await caseService.getAll();
      setCases(casesData.cases || []);
    } catch (err) {
      console.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalCases: cases.length,
    openCases: cases.filter((c: any) => c.status === 'open').length,
    underReview: cases.filter((c: any) => c.status === 'under_review').length,
    resolved: cases.filter((c: any) => c.status === 'closed_resolved').length,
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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Cases', value: stats.totalCases, icon: <FolderOpen size={24} />, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
            { label: 'Open Cases', value: stats.openCases, icon: <Clock size={24} />, color: 'text-green-600 bg-green-100 dark:bg-green-900/30' },
            { label: 'Under Review', value: stats.underReview, icon: <FileText size={24} />, color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30' },
            { label: 'Resolved', value: stats.resolved, icon: <CheckCircle size={24} />, color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30' },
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

        {/* Recent Cases */}
        <Card title="Recent Cases">
          <Table
            columns={[
              { key: 'caseNumber', header: 'Case #' },
              { key: 'title', header: 'Title' },
              { key: 'status', header: 'Status' },
              { key: 'sensitivity', header: 'Sensitivity' },
              { key: 'incidentDate', header: 'Date' },
              { key: 'actions', header: '' },
            ]}
            data={cases.slice(0, 10).map((c: any) => ({
              ...c,
              status: <Badge variant={getStatusBadge(c.status)}>{c.status.replace('_', ' ')}</Badge>,
              incidentDate: new Date(c.incidentDate).toLocaleDateString(),
              actions: (
                <Button variant="outline" size="sm" onClick={() => navigate(`/cases/${c._id}`)}>
                  View
                </Button>
              ),
            }))}
          />
          <div className="mt-4">
            <Button variant="primary" onClick={() => navigate('/cases')}>
              View All Cases
            </Button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};