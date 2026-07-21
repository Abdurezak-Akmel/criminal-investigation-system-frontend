import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Badge, Alert, Button } from '../../components';
import { AppLayout } from '../../components/Layout/AppLayout';
import { chainService } from '../../services/chainService';
import { evidenceService } from '../../services/evidenceService';

export const ChainOfCustodyPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [chainOfCustody, setChainOfCustody] = useState<any[]>([]);
  const [evidenceInfo, setEvidenceInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchChainOfCustody();
    }
  }, [id]);

  const fetchChainOfCustody = async () => {
    try {
      const [chainResponse, evidenceResponse] = await Promise.all([
        chainService.getByEvidenceId(id!),
        evidenceService.getById(id!),
      ]);

      setChainOfCustody(chainResponse.entries || chainResponse.chain || []);
      if (evidenceResponse.success) {
        setEvidenceInfo(evidenceResponse.evidence);
      }
    } catch (err) {
      setError('Failed to fetch chain of custody');
    } finally {
      setLoading(false);
    }
  };

  const getActionBadge = (actionType: string): 'success' | 'error' | 'warning' | 'info' | 'default' => {
    const variants: Record<string, 'success' | 'error' | 'warning' | 'info' | 'default'> = {
      SUBMITTED: 'info',
      VIEWED: 'default',
      DOWNLOADED: 'warning',
      DECRYPTED: 'error',
      STATUS_CHANGE: 'success',
    };
    return variants[actionType] || 'default';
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

  if (error) {
    return (
      <AppLayout>
        <Alert variant="error">{error}</Alert>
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

        {evidenceInfo && (
          <Card className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Evidence Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Tag Number</p>
                <p className="font-semibold text-gray-800 dark:text-white">
                  {evidenceInfo.evidenceTagNumber || 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">File Name</p>
                <p className="font-semibold text-gray-800 dark:text-white">
                  {evidenceInfo.originalFilename}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                <Badge variant={evidenceInfo.status === 'accepted_in_evidence' ? 'success' : 'info'}>
                  {evidenceInfo.status.replace(/_/g, ' ')}
                </Badge>
              </div>
            </div>
          </Card>
        )}

        <Card title="Chain of Custody Log">
          <Table
            columns={[
              { key: 'actionType', header: 'Action' },
              { key: 'actionBy', header: 'Performed By' },
              { key: 'previousStatus', header: 'Previous Status' },
              { key: 'newStatus', header: 'New Status' },
              { key: 'reasonForAction', header: 'Reason' },
              { key: 'ipAddress', header: 'IP Address' },
              { key: 'actionTimestamp', header: 'Timestamp' },
            ]}
            data={chainOfCustody.map((c: any) => ({
              ...c,
              actionType: <Badge variant={getActionBadge(c.actionType)}>{c.actionType}</Badge>,
              actionBy: c.actionBy?.fullName || 'System',
              previousStatus: c.previousStatus || '-',
              newStatus: c.newStatus || '-',
              actionTimestamp: new Date(c.actionTimestamp).toLocaleString(),
            }))}
          />
        </Card>
      </div>
    </AppLayout>
  );
};