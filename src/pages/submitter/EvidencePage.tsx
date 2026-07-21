import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Table, Badge, Input, Modal, Alert } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { evidenceService } from '../../services/evidenceService';
import { caseService } from '../../services/caseService';

export const EvidencePage: React.FC = () => {
  const navigate = useNavigate();
  const [evidence, setEvidence] = useState<any[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    caseId: '',
    description: '',
  });
  const [cases, setCases] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [evidenceData, casesData] = await Promise.all([
        evidenceService.getAll(),
        caseService.getAll(),
      ]);
      setEvidence(evidenceData.evidence || []);
      setCases(casesData.cases || []);
    } catch (err) {
      console.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedFile) {
      setError('Please select a file');
      return;
    }

    const uploadData = new FormData();
    uploadData.append('file', selectedFile);
    uploadData.append('caseId', formData.caseId);
    uploadData.append('description', formData.description);

    try {
      const data = await evidenceService.create(uploadData);

      if (data.success) {
        setShowUploadModal(false);
        fetchData();
        setSelectedFile(null);
        setFormData({ caseId: '', description: '' });
      } else {
        setError(data.message || 'Failed to upload evidence');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Connection error. Please try again.');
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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Evidence</h1>
        <Button variant="primary" onClick={() => setShowUploadModal(true)}>
          + Upload Evidence
        </Button>
      </div>

      {/* Evidence Table */}
      <Card>
        <Table
          columns={[
            { key: 'evidenceTagNumber', header: 'Tag #' },
            { key: 'originalFilename', header: 'File Name' },
            { key: 'fileType', header: 'Type' },
            { key: 'fileSize', header: 'Size' },
            { key: 'status', header: 'Status' },
            { key: 'uploadedAt', header: 'Uploaded' },
            { key: 'actions', header: '' },
          ]}
          data={evidence.map((e: any) => ({
            ...e,
            fileSize: `${(e.fileSize / 1024).toFixed(2)} KB`,
            status: <Badge variant={getStatusBadge(e.status)}>{e.status.replace(/_/g, ' ')}</Badge>,
            uploadedAt: new Date(e.uploadedAt).toLocaleDateString(),
            actions: (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/chain-of-custody/${e._id}`)}
                >
                  Chain
                </Button>
              </div>
            ),
          }))}
        />
      </Card>

      {/* Upload Modal */}
      <Modal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} title="Upload Evidence">
        {error && <Alert variant="error">{error}</Alert>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Case
            </label>
            <select
              value={formData.caseId}
              onChange={(e) => setFormData({ ...formData, caseId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select a case...</option>
              {cases.map((c: any) => (
                <option key={c._id} value={c._id}>
                  {c.caseNumber} - {c.title}
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              File
            </label>
            <input
              type="file"
              onChange={handleFileSelect}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              required
            />
          </div>
          <div className="flex gap-4">
            <Button type="submit" variant="primary">
              Upload
            </Button>
            <Button type="button" variant="ghost" onClick={() => setShowUploadModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
};