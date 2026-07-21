import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Table, Badge, Input, Select, Modal, Alert } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { caseService } from '../../services/caseService';
import { userService } from '../../services/userService';

export const AdminCasesPage: React.FC = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState<any[]>([]);
  const [filteredCases, setFilteredCases] = useState<any[]>([]);
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [investigators, setInvestigators] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    status: '',
    sensitivity: '',
    search: '',
  });

  const [assignData, setAssignData] = useState({
    assignedInvestigator: '',
  });

  const [statusData, setStatusData] = useState({
    status: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterCases();
  }, [cases, filters]);

  const fetchData = async () => {
    try {
      const [casesData, usersData] = await Promise.all([
        caseService.getAll(),
        userService.getAll(),
      ]);
      setCases(casesData.cases || []);
      setInvestigators(usersData.users?.filter((u: any) => u.role === 'referee') || []);
    } catch (err) {
      console.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const filterCases = () => {
    let filtered = [...cases];

    if (filters.status) {
      filtered = filtered.filter((c) => c.status === filters.status);
    }
    if (filters.sensitivity) {
      filtered = filtered.filter((c) => c.sensitivity === filters.sensitivity);
    }
    if (filters.search) {
      filtered = filtered.filter(
        (c) =>
          c.title?.toLowerCase().includes(filters.search.toLowerCase()) ||
          c.caseNumber?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredCases(filtered);
  };

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const data = await caseService.update(selectedCase._id, {
        assignedInvestigator: assignData.assignedInvestigator,
      });

      if (data.success) {
        setShowAssignModal(false);
        fetchData();
        setSelectedCase(null);
        setAssignData({ assignedInvestigator: '' });
      } else {
        setError(data.message || 'Failed to assign investigator');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Connection error. Please try again.');
    }
  };

  const handleStatusChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const data = await caseService.update(selectedCase._id, {
        status: statusData.status,
      });

      if (data.success) {
        setShowStatusModal(false);
        fetchData();
        setSelectedCase(null);
        setStatusData({ status: '' });
      } else {
        setError(data.message || 'Failed to update status');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Connection error. Please try again.');
    }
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Cases Review</h1>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search cases..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <Select
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'open', label: 'Open' },
              { value: 'under_review', label: 'Under Review' },
              { value: 'deferred', label: 'Deferred' },
              { value: 'closed_resolved', label: 'Resolved' },
              { value: 'closed_unresolved', label: 'Unresolved' },
            ]}
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          />
          <Select
            options={[
              { value: '', label: 'All Sensitivity' },
              { value: 'public', label: 'Public' },
              { value: 'restricted', label: 'Restricted' },
              { value: 'confidential', label: 'Confidential' },
              { value: 'highly_classified', label: 'Highly Classified' },
            ]}
            value={filters.sensitivity}
            onChange={(e) => setFilters({ ...filters, sensitivity: e.target.value })}
          />
        </div>
      </Card>

      {/* Cases Table */}
      <Card>
        <Table
          columns={[
            { key: 'caseNumber', header: 'Case #' },
            { key: 'title', header: 'Title' },
            { key: 'status', header: 'Status' },
            { key: 'sensitivity', header: 'Sensitivity' },
            { key: 'assignedInvestigator', header: 'Assigned To' },
            { key: 'incidentDate', header: 'Date' },
            { key: 'actions', header: '' },
          ]}
          data={filteredCases.map((c: any) => ({
            ...c,
            status: <Badge variant={getStatusBadge(c.status)}>{c.status.replace('_', ' ')}</Badge>,
            assignedInvestigator: c.assignedInvestigator?.fullName || 'Unassigned',
            incidentDate: new Date(c.incidentDate).toLocaleDateString(),
            actions: (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => navigate(`/cases/${c._id}`)}>
                  View
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedCase(c);
                    setShowAssignModal(true);
                  }}
                >
                  Assign
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedCase(c);
                    setShowStatusModal(true);
                  }}
                >
                  Status
                </Button>
              </div>
            ),
          }))}
        />
      </Card>

      {/* Assign Modal */}
      <Modal isOpen={showAssignModal} onClose={() => setShowAssignModal(false)} title="Assign Investigator">
        {error && <Alert variant="error">{error}</Alert>}
        <form onSubmit={handleAssign} className="space-y-4">
          <Select
            label="Select Investigator"
            options={[
              { value: '', label: 'Select an investigator...' },
              ...investigators.map((i: any) => ({ value: i.id, label: `${i.fullName} (${i.badgeNumber})` })),
            ]}
            value={assignData.assignedInvestigator}
            onChange={(e) => setAssignData({ ...assignData, assignedInvestigator: e.target.value })}
            required
          />
          <div className="flex gap-4">
            <Button type="submit" variant="primary">
              Assign
            </Button>
            <Button type="button" variant="ghost" onClick={() => setShowAssignModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Status Modal */}
      <Modal isOpen={showStatusModal} onClose={() => setShowStatusModal(false)} title="Update Case Status">
        {error && <Alert variant="error">{error}</Alert>}
        <form onSubmit={handleStatusChange} className="space-y-4">
          <Select
            label="Status"
            options={[
              { value: 'open', label: 'Open' },
              { value: 'under_review', label: 'Under Review' },
              { value: 'deferred', label: 'Deferred' },
              { value: 'closed_resolved', label: 'Resolved' },
              { value: 'closed_unresolved', label: 'Unresolved' },
            ]}
            value={statusData.status}
            onChange={(e) => setStatusData({ ...statusData, status: e.target.value })}
            required
          />
          <div className="flex gap-4">
            <Button type="submit" variant="primary">
              Update Status
            </Button>
            <Button type="button" variant="ghost" onClick={() => setShowStatusModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
};