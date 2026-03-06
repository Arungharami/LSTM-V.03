'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Transaction } from '@/lib/types';
import { mockTransactions, mockAlerts } from '@/lib/data';
import Link from 'next/link';

import type { GenerateSyntheticTransactionsOutput } from '@/ai/flows/generate-synthetic-transactions';
import { useToast } from '@/hooks/use-toast';

const statusStyles = {
  low: 'bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30',
  high: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30',
};

export function TransactionsTable() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Add a default reviewed and dismissed transaction for demonstration
    const reviewedTxn = mockTransactions.find(t => t.id === 'txn_6_generated_high_risk');
    const userConfirmedTxn = mockTransactions.find(t => t.id === 'txn_7_user_confirmed');
    if (!reviewedTxn) {
      mockAlerts.push({
        id: 'alert_3',
        transactionId: 'txn_6_generated_high_risk',
        fraudProbability: 0.88,
        status: 'reviewed',
        assignedTo: 'user-3',
        notes: [
          {
            content: 'User confirmed the transaction was legitimate. False positive.',
            authorId: 'user-3',
            timestamp: new Date('2024-05-21T11:30:00Z'),
          },
        ],
        createdAt: new Date('2024-05-21T10:00:00Z'),
        updatedAt: new Date('2024-05-21T11:30:00Z'),
      });
    }
     if (!userConfirmedTxn) {
      mockAlerts.push({
        id: 'alert_4',
        transactionId: 'txn_7_user_confirmed',
        fraudProbability: 0.95,
        status: 'dismissed',
        assignedTo: 'user-1',
        notes: [
          {
            content: 'Confirmed with user, this was a gift purchase.',
            authorId: 'user-1',
            timestamp: new Date('2024-05-20T11:30:00Z'),
          },
        ],
        createdAt: new Date('2024-05-20T10:00:00Z'),
        updatedAt: new Date('2024-05-20T11:30:00Z'),
      });
    }
  }, []);


  const handleGenerateTransactions = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/genkit/flow/generateSyntheticTransactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          count: 5,
          prompt: "one high-value international purchase, one small coffee shop purchase, one mid-value online retail, one flagged transaction for unusual merchant, and one standard grocery shopping.",
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate transactions');
      }

      const result: GenerateSyntheticTransactionsOutput = await response.json();
      
      const newTransactions: Transaction[] = result.map((t, i) => {
        const fraudProbability = Math.random();
        let status: 'low' | 'medium' | 'high' = 'low';
        if (fraudProbability > 0.8) status = 'high';
        else if (fraudProbability > 0.5) status = 'medium';

        return {
          id: `gen_${Date.now()}_${i}`,
          cardId: t.cardId,
          userId: t.userId,
          amount: t.amount,
          currency: t.currency,
          time: new Date(t.time),
          location: t.location,
          merchantCategory: t.merchantCategory,
          fraudProbability: fraudProbability,
          isFraud: fraudProbability > 0.8,
          status: status,
        };
      });

      setTransactions(prev => [...newTransactions, ...prev]);
      toast({
        title: "Success",
        description: `${newTransactions.length} new transactions generated.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate new transactions.",
      });
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Live Transactions</CardTitle>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1" onClick={handleGenerateTransactions} disabled={isLoading}>
          <div>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Generate'}
          </div>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Card</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-center">Risk</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => {
              const alertForTxn = mockAlerts.find(a => a.transactionId === transaction.id);
              const linkUrl = (transaction.isFraud && alertForTxn) ? `/alerts/${alertForTxn.id}` : '#';
              const isLinkDisabled = !transaction.isFraud || !alertForTxn;

              return (
              <TableRow key={transaction.id}>
                <TableCell>
                  {isClient ? transaction.time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '...'}
                </TableCell>
                <TableCell className="font-mono">{transaction.cardId}</TableCell>
                <TableCell>{transaction.location}</TableCell>
                <TableCell className="text-right">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: transaction.currency,
                  }).format(transaction.amount)}
                </TableCell>
                <TableCell className="text-center">
                  {transaction.fraudProbability?.toFixed(2) ?? 'N/A'}
                </TableCell>
                <TableCell className="text-center">
                  <Badge
                    variant="outline"
                    className={cn('capitalize', statusStyles[transaction.status])}
                  >
                    {transaction.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild size="icon" variant="ghost" className="h-8 w-8" disabled={isLinkDisabled}>
                     <Link href={linkUrl}>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
