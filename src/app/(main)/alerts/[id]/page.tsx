'use client';

import {
  ChevronLeft,
  MessageSquare,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/shared/page-header';
import { ExplanationChart } from '@/components/alerts/explanation-chart';
import { mockAlerts, mockTransactions, mockPrediction, mockUsers, mockUser } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useEffect, useState } from 'react';
import type { Alert } from '@/lib/types';
import type { ExplainFraudPredictionOutput } from '@/ai/flows/explain-fraud-prediction';

const DetailItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div>
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="text-md font-medium">{value}</p>
  </div>
);

export default function AlertDetailPage({ params }: { params: { id: string } }) {
  const initialAlert = mockAlerts.find((a) => a.id === params.id);

  const [alert, setAlert] = useState<Alert | undefined>(initialAlert);
  const [newNote, setNewNote] = useState('');
  const [isClient, setIsClient] = useState(false);

  const transaction = mockTransactions.find(
    (t) => t.id === alert?.transactionId
  );

  const [explanationText, setExplanationText] = useState('Generating explanation...');
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    setIsClient(true);
    const fetchExplanation = async () => {
      if (!transaction) return;
      setIsGenerating(true);
      try {
        const response = await fetch('/api/genkit/flow/explainFraudPrediction', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            transactionId: transaction.id,
            amount: transaction.amount,
            currency: transaction.currency,
            merchantCategory: transaction.merchantCategory,
            fraudProbability: transaction.fraudProbability,
            isFraud: transaction.isFraud,
            explanations: mockPrediction.explanations,
          }),
        });
        if (!response.ok) throw new Error('Failed to fetch explanation.');

        const result: ExplainFraudPredictionOutput = await response.json();
        setExplanationText(result);
      } catch (error) {
        console.error(error);
        setExplanationText('Could not generate explanation.');
      } finally {
        setIsGenerating(false);
      }
    };

    fetchExplanation();
  }, [transaction]);

  if (!alert || !transaction) {
    return <div>Alert not found</div>;
  }

  const handleStatusChange = (status: 'reviewed' | 'dismissed') => {
    setAlert((prev) => (prev ? { ...prev, status, updatedAt: new Date() } : undefined));
  };

  const handleAssigneeChange = (userId: string) => {
    setAlert((prev) => (prev ? { ...prev, assignedTo: userId, updatedAt: new Date() } : undefined));
  };

  const handleAddNote = () => {
    if (newNote.trim() && alert) {
      const noteToAdd = {
        content: newNote,
        authorId: mockUser.id, // Assuming the current user is adding the note
        timestamp: new Date(),
      };
      setAlert({ ...alert, notes: [...alert.notes, noteToAdd], updatedAt: new Date() });
      setNewNote('');
    }
  };

  const assignee = mockUsers.find(u => u.id === alert.assignedTo);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <PageHeader title={`Alert: ${alert.transactionId}`}>
        <Button variant="outline" size="sm" asChild>
          <Link href="/alerts">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Alerts
          </Link>
        </Button>
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 grid gap-6">
          <ExplanationChart explanations={mockPrediction.explanations} />
          <Card>
            <CardHeader>
              <CardTitle>AI Explanation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {isGenerating ? 'Generating explanation...' : explanationText}
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction Details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <DetailItem
                label="Amount"
                value={
                  <>
                    <Badge variant="secondary">{transaction.currency}</Badge>{' '}
                    {transaction.amount.toFixed(2)}
                  </>
                }
              />
              <DetailItem
                label="Risk Score"
                value={
                  <span className="font-mono text-red-400">
                    {transaction.fraudProbability?.toFixed(2)}
                  </span>
                }
              />
              <DetailItem label="Location" value={transaction.location} />
              <DetailItem
                label="Merchant"
                value={transaction.merchantCategory}
              />
              <DetailItem
                label="Time"
                value={isClient ? transaction.time.toLocaleString() : '...'}
              />
              <DetailItem label="Card" value={transaction.cardId} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Case Management</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <DetailItem
                label="Status"
                value={<Badge variant="outline">{alert.status}</Badge>}
              />
              <div className="grid gap-2">
                 <p className="text-sm text-muted-foreground">Assigned To</p>
                 <Select value={alert.assignedTo ?? ''} onValueChange={handleAssigneeChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Assign to an analyst" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockUsers.map(user => (
                       <SelectItem key={user.id} value={user.id}>{user.displayName}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className='w-full' onClick={() => handleStatusChange('reviewed')}>
                  <CheckCircle className="mr-2 h-4 w-4" /> Mark as Reviewed
                </Button>
                <Button variant="outline" size="sm" className='w-full' onClick={() => handleStatusChange('dismissed')}>
                  <XCircle className="mr-2 h-4 w-4" /> Dismiss
                </Button>
              </div>
              <Separator />
              <div className="grid gap-2">
                <h3 className="flex items-center gap-2 font-semibold">
                  <MessageSquare className="h-5 w-5" /> Notes
                </h3>
                <div className="grid gap-3">
                  {alert.notes.map((note, index) => {
                    const author = mockUsers.find(u => u.id === note.authorId);
                    return (
                    <div key={index} className="flex items-start gap-3">
                      <Avatar className="h-8 w-8 border">
                         <AvatarImage src={author?.avatarUrl} />
                         <AvatarFallback>{author ? author.displayName.split(' ').map(n=>n[0]).join('') : 'U'}</AvatarFallback>
                      </Avatar>
                      <div className="grid gap-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{author?.displayName ?? 'Unknown User'}</p>
                          <p className="text-xs text-muted-foreground">
                            {isClient ? note.timestamp.toLocaleDateString() : '...'}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground">{note.content}</p>
                      </div>
                    </div>
                  )})}
                </div>
                 <div className="mt-4 flex flex-col gap-2">
                  <Textarea placeholder="Add a new note..." value={newNote} onChange={(e) => setNewNote(e.target.value)} />
                  <Button size="sm" className="self-end" onClick={handleAddNote}>Add Note</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
