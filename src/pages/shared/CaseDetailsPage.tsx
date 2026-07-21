import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Badge, Table, Alert, Container, Breadcrumb } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { caseService } from '../../services/caseService';
import { evidenceService } from '../../services/evidenceService';
import { chainService } from '../../services/chainService';

export const CaseDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState<any>(null);
  const [evidence, setEvidence] = useState<any[]>([]);
  const [chainOfCustody, setChainOfCustody] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchCaseDetails();
    }
  }, [id]);

  const fetchCaseDetails = async () => {
    try {
      const [caseResponse, evidenceResponse] = await Promise.all([
        caseService.getById(id!),
        evidenceService.getByCaseId(id!),
      ]);

      if (caseResponse.success) {
        setCaseData(caseResponse.case);
      }

      if (evidenceResponse.success) {
        setEvidence(evidenceResponse.evidence || []);
      }
    } catch (err) {
      setError('Failed to fetch case details');
    } finally {
      setLoading(false);
    }
  };

  const fetchChainForEvidence = async (evidenceId: string) => {
    try {
      const data = await chainService.getByEvidenceId(evidenceId);
      if (data.success) {
        setChainOfCustody(data.entries || []);
      }
    } catch (err) {
      console.error('Failed to fetch chain of custody');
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

  const getSensitivityBadge = (sensitivity: string): 'success' | 'error' | 'warning' | 'info' | 'default' => {
    const variants: Record<string, 'success' | 'error' | 'warning' | 'info' | 'default'> = {
      public: 'success',
      restricted: 'info',
      confidential: 'warning',
      highly_classified: 'error',
    };
    return variants[sensitivity] || 'default';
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

  if (error || !caseData) {
    return (
      <AppLayout>
        <Alert variant="error">{error || 'Case not found'}</Alert>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div>
        <div className="mb-6">
          <Button variant="ghost" onClick={() => window.history.back()}>
            ← Back
          </Button>
        </div>

        {/* Case Information */}
        <Card title="Case Information" className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Case Number</p>
              <p className="font-semibold text-gray-800 dark:text-white">{caseData.caseNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
              <Badge variant={getStatusBadge(caseData.status)}>{caseData.status.replace('_', ' ')}</Badge>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Title</p>
              <p className="font-semibold text-gray-800 dark:text-white">{caseData.title}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Sensitivity</p>
              <Badge variant={getSensitivityBadge(caseData.sensitivity)}>{caseData.sensitivity}</Badge>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Incident Date</p>
              <p className="font-semibold text-gray-800 dark:text-white">
                {new Date(caseData.incidentDate).toLocaleDateString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Assigned Investigator</p>
              <p className="font-semibold text-gray-800 dark:text-white">
                {caseData.assignedInvestigator?.fullName || 'Unassigned'}
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">Statute Offense</p>
              <p className="font-semibold text-gray-800 dark:text-white">{caseData.statuteOffense || 'N/A'}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
              <p className="text-gray-800 dark:text-white">{caseData.description}</p>
            </div>
          </div>
        </Card>

        {/* Evidence */}
        <Card title="Evidence" className="mb-6">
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
              status: (
                <Badge variant={e.status === 'accepted_in_evidence' ? 'success' : 'info'}>
                  {e.status.replace(/_/g, ' ')}
                </Badge>
              ),
              uploadedAt: new Date(e.uploadedAt).toLocaleDateString(),
              actions: (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/chain-of-custody/${e._id}`)}
                >
                  Chain
                </Button>
              ),
            }))}
          />
        </Card>
      </div>
    </AppLayout>
  );
};