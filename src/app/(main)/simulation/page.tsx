'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { GenerateSyntheticTransactionsOutput } from '@/ai/flows/generate-synthetic-transactions';
import type { Transaction } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const statusStyles = {
  low: 'bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30',
  medium:
    'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30',
  high: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30',
};

export default function SimulationPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [prompt, setPrompt] = useState(
    'A mix of everyday purchases and one high-value international transaction.'
  );
  const [count, setCount] = useState(5);

  const handleGenerateTransactions = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTransactions([]);
    try {
      const response = await fetch(
        '/api/genkit/flow/generateSyntheticTransactions',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt,
            count,
          }),
        }
      );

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

      setTransactions(newTransactions);
      toast({
        title: 'Success',
        description: `${newTransactions.length} new transactions generated.`,
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate new transactions.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Transaction Simulation" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Generator Settings</CardTitle>
              <CardDescription>
                Configure and run the synthetic data generator.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4" onSubmit={handleGenerateTransactions}>
                <div className="grid gap-2">
                  <Label htmlFor="tx-count">Number of Transactions</Label>
                  <Input
                    id="tx-count"
                    type="number"
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    min="1"
                    max="50"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="prompt">Generation Scenario</Label>
                  <Textarea
                    id="prompt"
                    placeholder="e.g., A series of small coffee shop purchases, followed by a large electronics purchase."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={4}
                  />
                </div>
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="animate-spin" />}
                  <span>Generate Data</span>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Generated Transactions</CardTitle>
              <CardDescription>
                Results from the simulation will appear here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex h-64 items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : transactions.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Card</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-center">Risk</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-mono">
                          {transaction.cardId}
                        </TableCell>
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
                            className={cn(
                              'capitalize',
                              statusStyles[transaction.status]
                            )}
                          >
                            {transaction.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed border-border">
                  <p className="text-muted-foreground">
                    No transactions generated yet.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Run the simulation to see results.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
