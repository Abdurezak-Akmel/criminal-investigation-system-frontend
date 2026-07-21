import React, { useState, useEffect } from 'react';
import { Card, Button, Table, Badge, Input, Select } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { evidenceService } from '../../services/evidenceService';
import api from '../../services/api';

export const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<any[]>([]);
  const [filteredReports, setFilteredReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    status: '',
    search: '',
  });

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterReports();
  }, [reports, filters]);

  const fetchReports = async () => {
    try {
      const data = await evidenceService.getAll();
      setReports(data.evidence || []);
    } catch (err) {
      console.error('Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const filterReports = () => {
    let filtered = [...reports];

    if (filters.status) {
      filtered = filtered.filter((r) => r.status === filters.status);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.originalFilename?.toLowerCase().includes(q) ||
          r.evidenceTagNumber?.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q)
      );
    }

    setFilteredReports(filtered);
  };

  const handleDownload = async (evidenceId: string) => {
    try {
      const response = await api.get(`/admin/download/${evidenceId}`, {
        responseType: 'blob',
      });

      if (response.status === 200) {
        const blob = new Blob([response.data]);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `evidence-${evidenceId}.file`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (err) {
      console.error('Failed to download report');
    }
  };

  const getStatusBadge = (status: string): 'success' | 'error' | 'warning' | 'info' | 'default' => {
    const variants: Record<string, 'success' | 'error' | 'warning' | 'info' | 'default'> = {
      submitted: 'info',
      accepted_in_evidence: 'success',
      rejected: 'error',
      sent_to_forensics: 'warning',
      disposed: 'default',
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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Reports</h1>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            placeholder="Search reports..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <Select
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'submitted', label: 'Submitted' },
              { value: 'accepted_in_evidence', label: 'Accepted' },
              { value: 'sent_to_forensics', label: 'Sent to Forensics' },
              { value: 'rejected', label: 'Rejected' },
            ]}
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          />
        </div>
      </Card>

      {/* Reports Table */}
      <Card>
        <Table
          columns={[
            { key: 'originalFilename', header: 'File Name' },
            { key: 'evidenceTagNumber', header: 'Evidence Tag' },
            { key: 'fileType', header: 'Type' },
            { key: 'fileSize', header: 'Size' },
            { key: 'status', header: 'Status' },
            { key: 'uploadedAt', header: 'Uploaded' },
            { key: 'actions', header: '' },
          ]}
          data={filteredReports.map((r: any) => ({
            ...r,
            fileSize: `${(r.fileSize / 1024).toFixed(2)} KB`,
            status: <Badge variant={getStatusBadge(r.status)}>{r.status.replace(/_/g, ' ')}</Badge>,
            uploadedAt: new Date(r.uploadedAt).toLocaleDateString(),
            actions: (
              <div className="flex gap-2">
                <Button variant="primary" size="sm" onClick={() => handleDownload(r._id)}>
                  Download
                </Button>
              </div>
            ),
          }))}
        />
      </Card>
    </AppLayout>
  );
};