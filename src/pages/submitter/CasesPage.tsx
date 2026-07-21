import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Table, Badge, Input, Select, Modal, Alert, Textarea } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { caseService } from '../../services/caseService';

export const CasesPage: React.FC = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState<any[]>([]);
  const [filteredCases, setFilteredCases] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    statuteOffense: '',
    incidentDate: '',
    sensitivity: 'restricted',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    status: '',
    sensitivity: '',
    search: '',
  });

  useEffect(() => {
    fetchCases();
  }, []);

  useEffect(() => {
    filterCases();
  }, [cases, filters]);

  const fetchCases = async () => {
    try {
      const data = await caseService.getAll();
      setCases(data.cases || []);
    } catch (err) {
      console.error('Failed to fetch cases');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const data = await caseService.create(formData);

      if (data.success) {
        setShowModal(false);
        fetchCases();
        setFormData({
          title: '',
          description: '',
          statuteOffense: '',
          incidentDate: '',
          sensitivity: 'restricted',
        });
      } else {
        setError(data.message || 'Failed to create case');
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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Cases</h1>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          + New Case
        </Button>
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
            { key: 'incidentDate', header: 'Date' },
            { key: 'actions', header: '' },
          ]}
          data={filteredCases.map((c: any) => ({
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
      </Card>

      {/* New Case Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Case">
        {error && <Alert variant="error">{error}</Alert>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <Textarea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <Input
            label="Statute Offense"
            value={formData.statuteOffense}
            onChange={(e) => setFormData({ ...formData, statuteOffense: e.target.value })}
          />
          <Input
            label="Incident Date"
            type="date"
            value={formData.incidentDate}
            onChange={(e) => setFormData({ ...formData, incidentDate: e.target.value })}
            required
          />
          <Select
            label="Sensitivity"
            options={[
              { value: 'public', label: 'Public' },
              { value: 'restricted', label: 'Restricted' },
              { value: 'confidential', label: 'Confidential' },
              { value: 'highly_classified', label: 'Highly Classified' },
            ]}
            value={formData.sensitivity}
            onChange={(e) => setFormData({ ...formData, sensitivity: e.target.value })}
          />
          <div className="flex gap-4">
            <Button type="submit" variant="primary">
              Create Case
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